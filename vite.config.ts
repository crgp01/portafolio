import { prepareImages } from './scripts/images'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(async ({ mode }) => {
  const { CONTACT_SCRIPT_URL } = loadEnv(mode, process.cwd(), 'CONTACT_SCRIPT_URL')

  return {
    plugins: [react()],
    define: {
      __IMAGE_MANIFEST__: JSON.stringify(await prepareImages()),
      'import.meta.env.CONTACT_SCRIPT_URL': JSON.stringify(CONTACT_SCRIPT_URL ?? ''),
    },
  }
})
