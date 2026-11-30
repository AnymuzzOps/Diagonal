const configuredNumber = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').trim()

// International number, including country code, with an optional leading plus.
export const whatsappNumber = /^\+?[1-9]\d{7,14}$/.test(configuredNumber)
  ? configuredNumber.replace(/^\+/, '')
  : ''
