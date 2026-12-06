import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { VoucherItems } from '../voucher_items/voucheritems.entity';

@Entity({ name: 'voucher' })
export class Voucher {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('int', { default: () => 0 })
  no_voucher: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  date: Date;

  @Column({
    type: 'varchar',
    collation: 'utf8mb4_general_ci',
    length: 30,
    default: 'Factura',
  })
  document_type: string;

  @Column('int', { default: () => 0 })
  id_patients: number;

  @Column('int', { default: () => 0 })
  id_client: number;

  @Column({ type: 'varchar', collation: 'utf8mb4_general_ci', length: 100 })
  business_name: string;

  @Column({ type: 'varchar', collation: 'utf8mb4_general_ci', length: 20 })
  rif: string;

  @Column({ type: 'varchar', collation: 'utf8mb4_general_ci', length: 250 })
  address: string;

  @Column('int', { default: () => 0 })
  id_users: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: () => 0 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: () => 0 })
  discount: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: () => 0 })
  discount_total: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: () => 0 })
  iva: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: () => 0 })
  iva_total: number;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: () => 0 })
  tax_base: number;

  @Column('tinyint', { default: () => 0 })
  deleted: boolean;

  @Column({ type: 'decimal', precision: 18, scale: 2, default: () => 0 })
  total: number;

  @Column({ type: 'json', nullable: true, default: null })
  foot_payments: unknown;

  @OneToMany(() => VoucherItems, (item) => item.voucher)
  voucherItems: VoucherItems[];
}
