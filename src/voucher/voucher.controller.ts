import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  ParseIntPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { VoucherService } from './voucher.service';
import { CreateVoucherDto } from './dto/create-voucher.dto';
import { UpdateVoucherDto } from './dto/update-voucher.dtp';
import { JwtUserGuard } from '../users/jwt-user.guard';

@Controller('voucher')
export class VoucherController {
  constructor(private voucherService: VoucherService) {}

  @Post()
  createVoucher(@Body() newVoucher: CreateVoucherDto) {
    return this.voucherService.createVoucher(newVoucher);
  }

  @UseGuards(JwtUserGuard)
  @Patch(':id')
  updateVoucher(
    @Param('id', ParseIntPipe) id: number,
    @Body() voucher: UpdateVoucherDto,
  ) {
    return this.voucherService.updateVoucher(id, voucher);
  }

  @UseGuards(JwtUserGuard)
  @Get(':id')
  getVoucher(@Param('id', ParseIntPipe) id: number) {
    return this.voucherService.getVoucher(id);
  }

  @UseGuards(JwtUserGuard)
  @Get('/no/:no_voucher')
  getVoucherNo(@Param('no_voucher', ParseIntPipe) no_voucher: number) {
    return this.voucherService.getVoucherNo(no_voucher);
  }

  @UseGuards(JwtUserGuard)
  @Post('/numbers')
  getVoucherByNumber(@Body() body: { number: number[] }) {
    return this.voucherService.getVoucherByNumber(body.number);
  }

  @UseGuards(JwtUserGuard)
  @Post('/date')
  getVouchersDate(@Body() body: { date: Date }) {
    return this.voucherService.getVouchersDate(body.date);
  }
}
