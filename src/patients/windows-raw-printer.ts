import { execFile } from 'node:child_process';

const printScript = String.raw`
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
try {
  Add-Type -TypeDefinition @'
using System;
using System.ComponentModel;
using System.Runtime.InteropServices;

public static class ReceiptSpooler
{
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    private class Document
    {
        public string Name = "Comprobante paciente";
        public string Output = null;
        public string DataType = "RAW";
    }

    [DllImport("winspool.drv", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern bool OpenPrinter(string name, out IntPtr handle, IntPtr defaults);
    [DllImport("winspool.drv", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern uint StartDocPrinter(IntPtr handle, uint level, [In] Document document);
    [DllImport("winspool.drv", SetLastError = true)]
    private static extern bool StartPagePrinter(IntPtr handle);
    [DllImport("winspool.drv", SetLastError = true)]
    private static extern bool WritePrinter(IntPtr handle, byte[] data, uint size, out uint written);
    [DllImport("winspool.drv", SetLastError = true)]
    private static extern bool EndPagePrinter(IntPtr handle);
    [DllImport("winspool.drv", SetLastError = true)]
    private static extern bool EndDocPrinter(IntPtr handle);
    [DllImport("winspool.drv")]
    private static extern bool AbortPrinter(IntPtr handle);
    [DllImport("winspool.drv")]
    private static extern bool ClosePrinter(IntPtr handle);

    private static void Check(bool success)
    {
        if (!success) throw new Win32Exception(Marshal.GetLastWin32Error());
    }

    public static uint Print(string name, byte[] data)
    {
        IntPtr handle;
        Check(OpenPrinter(name, out handle, IntPtr.Zero));
        try
        {
            uint job = StartDocPrinter(handle, 1, new Document());
            Check(job != 0);
            try
            {
                Check(StartPagePrinter(handle));
                uint written;
                Check(WritePrinter(handle, data, (uint)data.Length, out written));
                if (written != data.Length) throw new InvalidOperationException("Incomplete RAW write");
                Check(EndPagePrinter(handle));
                Check(EndDocPrinter(handle));
                return job;
            }
            catch
            {
                AbortPrinter(handle);
                throw;
            }
        }
        finally
        {
            ClosePrinter(handle);
        }
    }
}
'@
  $name = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String([Console]::ReadLine()))
  $data = [Convert]::FromBase64String([Console]::In.ReadToEnd())
  [ReceiptSpooler]::Print($name, $data)
} catch {
  [Console]::Error.WriteLine($_.Exception.GetBaseException().Message)
  exit 1
}
`;

interface RawPrintJob {
  printer: string;
  data: Buffer;
  success(jobId: number): void;
  error(error: Error): void;
}

export const windowsRawPrinter = {
  printDirect({ printer, data, success, error }: RawPrintJob): void {
    const child = execFile(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', printScript],
      { windowsHide: true, timeout: 30_000 },
      (failure, stdout, stderr) => {
        if (failure) {
          error(new Error(stderr.trim() || failure.message));
          return;
        }
        success(Number(stdout.trim()));
      },
    );

    // Keep the queue name and receipt bytes out of the PowerShell command.
    child.stdin.on('error', error);
    child.stdin.end(
      Buffer.from(printer, 'utf8').toString('base64') +
        '\n' +
        data.toString('base64'),
    );
  },
};
