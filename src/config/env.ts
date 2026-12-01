/**
 * Single, typed entry point for environment variables.
 * Never read `import.meta.env` anywhere else — import `env` from here.
 */
function required(key: keyof ImportMetaEnv): string {
  const value = import.meta.env[key]
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}. See .env.example.`)
  }
  return value
}

export const env = {
  appName: import.meta.env.VITE_APP_NAME ?? 'Portfolio',
  apiBaseUrl: required('VITE_API_BASE_URL'),
  apiTimeoutMs: Number(import.meta.env.VITE_API_TIMEOUT_MS ?? 15_000),
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
} as const
