import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  Index,
  JoinColumn,
} from 'typeorm';
import { Voucher } from '../voucher/voucher.entity';
@Entity({ name: 'voucher_items' })
export class VoucherItems {
  @PrimaryGeneratedColumn()
  id: number;

  @Index('IDX_voucher_items_id_voucher')
  @Column('int', { default: () => 0 })
  id_voucher: number;

  @Column('int', { default: () => 0 })
  quantity: number;

  @Column({ type: 'varchar', length: 60, collation: 'utf8mb4_general_ci' })
  description: string;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: () => 0 })
  amount: number;

  @Column('int', { default: () => 0 })
  id_exams: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: () => 0 })
  total: number;

  @ManyToOne(() => Voucher, (voucher) => voucher.voucherItems, {
    nullable: false,
    onUpdate: 'NO ACTION',
    onDelete: 'NO ACTION',
  })
  @JoinColumn({ name: 'id_voucher' })
  voucher: Voucher;
}
