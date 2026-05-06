import { env } from 'bun'

export const URL_PARTS = env.URL?.split(':') || ['locahost', '3030']
export const PORT = URL_PARTS[1] || '3030'
export const HOSTNAME = URL_PARTS[0]
export const DEV_MODE = env.DEV_MODE == 'prod' ? 'prod' : 'dev'
export const LOG_IN_CONSOLE = env.LOG_IN_CONSOLE == 'true' || false