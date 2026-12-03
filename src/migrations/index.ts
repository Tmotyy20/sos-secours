import * as migration_20261203_142630_initial from './20261203_142630_initial';
import * as migration_20261203_150714_catalogue from './20261203_150714_catalogue';

export const migrations = [
  {
    up: migration_20261203_142630_initial.up,
    down: migration_20261203_142630_initial.down,
    name: '20261203_142630_initial',
  },
  {
    up: migration_20261203_150714_catalogue.up,
    down: migration_20261203_150714_catalogue.down,
    name: '20261203_150714_catalogue'
  },
];
