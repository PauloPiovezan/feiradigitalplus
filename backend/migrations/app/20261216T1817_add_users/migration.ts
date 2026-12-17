#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/306ba0a26b86525960cd5f336f16bb5c68279ce366274ead8e9e5760919b9b07/contract';
import startContract from '../../snapshots/306ba0a26b86525960cd5f336f16bb5c68279ce366274ead8e9e5760919b9b07/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e285c254d05dda8b00da8c13e5e1c9dfa6dc355fa8eced4f67d2d44d2b51ca63/contract';
import endContract from '../../snapshots/e285c254d05dda8b00da8c13e5e1c9dfa6dc355fa8eced4f67d2d44d2b51ca63/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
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
        constraints: [primaryKey(['id'], { name: 'users_pkey' })],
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
