import { NotFoundException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Voucher } from './voucher.entity';
import { Repository } from 'typeorm';
import { CreateVoucherDto } from './dto/create-voucher.dto';
import { UpdateVoucherDto } from './dto/update-voucher.dtp';

@Injectable()
export class VoucherService {
  constructor(
    @InjectRepository(Voucher) private voucherRepository: Repository<Voucher>,
  ) {}

  async createVoucher(voucher: CreateVoucherDto): Promise<Voucher> {
    return this.voucherRepository.save(voucher);
  }

  async updateVoucher(id: number, voucher: UpdateVoucherDto) {
    const voucherFound = await this.voucherRepository.findOne({
      where: {
        id,
      },
    });
    if (!voucherFound) {
      throw new NotFoundException('Comprobante no encontrado');
    }
    const updateVoucher = Object.assign(voucherFound, voucher);
    return this.voucherRepository.save(updateVoucher);
  }

  async getVoucher(id: number) {
    const voucherFound = await this.voucherRepository.findOne({
      where: {
        id,
      },
      relations: ['voucherItems'],
    });
    if (!voucherFound) {
      throw new NotFoundException('Comprobante no encontrado');
    }
    return voucherFound;
  }

  async getVoucherNo(no_voucher: number) {
    const voucherFound = await this.voucherRepository.findOne({
      where: {
        no_voucher,
      },
      relations: ['voucherItems'],
    });
    if (!voucherFound) {
      throw new NotFoundException('Comprobante no encontrado');
    }
    return voucherFound;
  }

  async getVoucherByNumber(number: number[]) {
    if (number.length === 0) return [];
    const type = 'Factura';
    return this.voucherRepository
      .createQueryBuilder('voucher')
      .leftJoinAndSelect('voucher.voucherItems', 'items')
      .where('voucher.no_voucher IN (:...number)', { number })
      .andWhere('voucher.document_type = :type', { type })
      .orderBy('voucher.id', 'ASC')
      .getMany();
  }

  async getVouchersDate(admission: Date) {
    return this.voucherRepository
      .createQueryBuilder('voucher')
      .leftJoinAndSelect('voucher.voucherItems', 'items')
      .where('DATE(voucher.date) = :admission', { admission })
      .orderBy('voucher.id', 'ASC')
      .getMany();
  }
}
