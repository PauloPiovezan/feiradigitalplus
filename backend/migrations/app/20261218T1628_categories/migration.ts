#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/e285c254d05dda8b00da8c13e5e1c9dfa6dc355fa8eced4f67d2d44d2b51ca63/contract';
import startContract from '../../snapshots/e285c254d05dda8b00da8c13e5e1c9dfa6dc355fa8eced4f67d2d44d2b51ca63/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/f5438803c8b67936ed9e37c88aae8333f1522141482873ceccfd56807a5d46dd/contract';
import endContract from '../../snapshots/f5438803c8b67936ed9e37c88aae8333f1522141482873ceccfd56807a5d46dd/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'listings',
        column: 'category',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
