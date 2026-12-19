import { SHEETS_CONFIG } from '../config/sheets.config'
import { EMAILJS_CONFIG } from '../config/emailjs.config'

async function postToSheets(payload) {
  const response = await fetch(SHEETS_CONFIG.SCRIPT_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Sheets error: ${response.status}`)
  }

  const json = await response.json()
  if (json.status !== 'success') {
    throw new Error(json.message || 'Sheets submission failed')
  }
  return json
}

async function postToEmailJS(payload) {
  const formattedSummary = [
    `Subject: ${payload.subject}`,
    `From: ${payload.name} (${payload.email})`,
    `Phone: ${payload.phone}`,
    `Message: ${payload.message}`,
  ].join('\n')

  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: EMAILJS_CONFIG.SERVICE_ID,
      template_id: EMAILJS_CONFIG.TEMPLATE_ID,
      user_id: EMAILJS_CONFIG.PUBLIC_KEY,
      template_params: {
        to_email: EMAILJS_CONFIG.TO_EMAIL,
        otp_code: formattedSummary,
      },
    }),
  })

  if (!response.ok) {
    throw new Error(`EmailJS error: ${response.status}`)
  }
  return { status: 'success', channel: 'emailjs' }
}

export async function sendContactMessage(formData) {
  const payload = {
    name: formData.name.trim(),
    email: formData.email.trim().toLowerCase(),
    phone: formData.phone.trim() || 'Not provided',
    subject: formData.subject,
    message: formData.message.trim(),
  }

  const [sheetsResult, emailResult] = await Promise.allSettled([
    postToSheets(payload),
    postToEmailJS(payload),
  ])

  if (sheetsResult.status === 'rejected' && emailResult.status === 'rejected') {
    throw new Error('Submission failed on both Google Sheets and EmailJS')
  }

  return {
    status: 'success',
    sheets: sheetsResult.status,
    email: emailResult.status,
  }
}
