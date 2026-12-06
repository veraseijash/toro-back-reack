import {
  Body,
  Controller,
  Post,
  Param,
  ParseIntPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { VoucherItemsService } from './voucheritems.service';
import { CreateVoucherItemsDto } from './dto/create-voucheritems.dto';
import { UpdateVoucherItemsDto } from './dto/update-voucheritems.dto';
import { JwtUserGuard } from '../users/jwt-user.guard';

@Controller('voucheritems')
export class VoucherItemsController {
  constructor(private voucherItemsService: VoucherItemsService) {}

  @Post()
  createVoucherItems(@Body() newVoucherItems: CreateVoucherItemsDto) {
    return this.voucherItemsService.createVoucherItems(newVoucherItems);
  }

  @UseGuards(JwtUserGuard)
  @Patch(':id')
  updateVoucherItems(
    @Param('id', ParseIntPipe) id: number,
    @Body() voucherItems: UpdateVoucherItemsDto,
  ) {
    return this.voucherItemsService.updateVoucherItems(id, voucherItems);
  }
}
