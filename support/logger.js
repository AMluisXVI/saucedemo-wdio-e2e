// Logger compartido por todos los page objects.
// Escribe mensajes con hora, nivel (INFO, WARN, ERROR) y número de worker.
import logger from '@wdio/logger';

// 'saucedemo' es el nombre del logger; su nivel se controla en wdio.conf.js (logLevels).
export const log = logger('saucedemo');
