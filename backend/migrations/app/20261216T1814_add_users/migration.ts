#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/062c559ad5cc3344d88f3a66720c3fdc0bea2399957bab46f28441b3c9e96d3a/contract';
import endContract from '../../snapshots/062c559ad5cc3344d88f3a66720c3fdc0bea2399957bab46f28441b3c9e96d3a/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/306ba0a26b86525960cd5f336f16bb5c68279ce366274ead8e9e5760919b9b07/contract';
import startContract from '../../snapshots/306ba0a26b86525960cd5f336f16bb5c68279ce366274ead8e9e5760919b9b07/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'listings',
        constraint: 'listings_pkey',
        kind: 'primaryKey',
      }),
      this.createTable({
        schema: 'public',
        table: 'users',
        columns: [
          col('id', 'uuid', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/uuid@1' },
          }),
          col('password', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('username', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'listings',
        column: 'userId',
        type: 'uuid',
      }),
      this.addUnique({
        schema: 'public',
        table: 'users',
        constraint: 'users_username_key',
        columns: ['username'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'listings',
        index: 'listings_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'listings',
        foreignKey: {
          name: 'listings_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
