import { NotFoundException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { VoucherItems } from './voucheritems.entity';
import { Repository } from 'typeorm';
import { CreateVoucherItemsDto } from './dto/create-voucheritems.dto';
import { UpdateVoucherItemsDto } from './dto/update-voucheritems.dto';

@Injectable()
export class VoucherItemsService {
  constructor(
    @InjectRepository(VoucherItems)
    private voucherItemsRepository: Repository<VoucherItems>,
  ) {}

  async createVoucherItems(
    voucherItems: CreateVoucherItemsDto,
  ): Promise<VoucherItems> {
    return this.voucherItemsRepository.save(voucherItems);
  }

  async updateVoucherItems(id: number, voucherItems: UpdateVoucherItemsDto) {
    const voucherItemsFound = await this.voucherItemsRepository.findOne({
      where: {
        id,
      },
    });
    if (!voucherItemsFound) {
      throw new NotFoundException('Ítem de comprobante no encontrado');
    }
    const updateVoucher = Object.assign(voucherItemsFound, voucherItems);
    return this.voucherItemsRepository.save(updateVoucher);
  }
}
