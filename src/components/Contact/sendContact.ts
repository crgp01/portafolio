import type { ContactFormData } from '../../types'

export async function sendContact(form: ContactFormData, website: string) {
  const endpoint = import.meta.env.CONTACT_SCRIPT_URL?.trim()
  if (!endpoint || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint)) {
    const message = 'Set CONTACT_SCRIPT_URL in .env.local to the Apps Script web app URL ending in /exec, then restart Vite.'
    if (import.meta.env.DEV) console.warn(message)
    throw new Error(message)
  }

  // A form-encoded POST avoids a cross-origin preflight. Read the save receipt.
  const response = await fetch(endpoint, {
    method: 'POST',
    body: new URLSearchParams({ ...form, website }),
    credentials: 'omit',
    signal: AbortSignal.timeout(20000),
  })
  if (!response.ok || (await response.json()).ok !== true) {
    throw new Error('Submission not confirmed')
  }
}
