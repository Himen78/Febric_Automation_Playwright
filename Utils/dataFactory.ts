import { randomBytes } from 'node:crypto';

/**
 * A short username that is unique per run, so repeated and parallel runs don't collide on the shared demo site.
 * Keep it short: ParaBank rejects long usernames with a misleading "username already exists" error.
 */
export function uniqueUsername(prefix = 'u'): string {
  return `${prefix}${Date.now().toString(36)}${randomBytes(2).toString('hex')}`;
}
