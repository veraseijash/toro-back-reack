import { Module } from '@nestjs/common';
import { VoucherItemsController } from './voucheritems.controller';
import { VoucherItemsService } from './voucheritems.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VoucherItems } from './voucheritems.entity';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from '../users/jwt.constants';
import { JwtStrategy } from '../users/jwt.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([VoucherItems]),
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '20h' },
    }),
  ],
  controllers: [VoucherItemsController],
  providers: [VoucherItemsService, JwtStrategy],
})
export class VoucherItemsModule {}
