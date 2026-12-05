import { env } from '../config/env';

type Level = 'debug' | 'info' | 'warn' | 'error';

const LEVELS: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };
const threshold = LEVELS[(env.logLevel as Level) in LEVELS ? (env.logLevel as Level) : 'info'];

function write(level: Level, tag: string, message: string): void {
  if (LEVELS[level] < threshold) return;
  const line = `${new Date().toISOString()} [${tag}] ${message}`;
  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
}

/** Central logger. Use this instead of console.* (enforced by ESLint). Level is set by LOG_LEVEL. */
export class Logger {
  static debug(message: string): void {
    write('debug', 'DEBUG', message);
  }

  static info(message: string): void {
    write('info', 'INFO', message);
  }

  static step(message: string): void {
    write('info', 'STEP', message);
  }

  static success(message: string): void {
    write('info', 'PASS', message);
  }

  static warn(message: string): void {
    write('warn', 'WARN', message);
  }

  static error(message: string): void {
    write('error', 'ERROR', message);
  }

  static divider(): void {
    write('info', 'INFO', '-'.repeat(45));
  }
}
