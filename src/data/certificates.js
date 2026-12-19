import { SHEETS_CONFIG } from '../config/sheets.config'

/**
 * Local fallback certificate registry (works offline / zero backend).
 * When SHEETS_CONFIG.CERT_SCRIPT_URL is configured, live Google Sheet lookup runs first.
 */
export const CERTIFICATES_DATA = [
  {
    id: 'SHS-INT-2026-0001',
    type: 'Internship Certificate',
    studentName: 'Sample Intern',
    program: 'Full-Stack Web & React Development Internship',
    duration: '30 Days (Live Project Track)',
    issueDate: '2026-05-15',
    mentor: 'Shorubenix Engineering Team',
    status: 'Verified',
  },
  {
    id: 'SHS-CRS-2026-0001',
    type: 'Course Certificate',
    studentName: 'Sample Learner',
    program: 'Python, AI & Machine Learning Certification',
    duration: '8 Weeks Hands-On Course',
    issueDate: '2026-06-01',
    mentor: 'Shorubenix R&D Division',
    status: 'Verified',
  },
]

export async function verifyCertificateById(rawId, localList = CERTIFICATES_DATA, customSheetUrl = '') {
  const certId = rawId.trim().toUpperCase()
  if (!certId) return null

  // Optional live Google Sheets Apps Script lookup
  const scriptUrl = customSheetUrl || SHEETS_CONFIG.CERT_SCRIPT_URL
  if (scriptUrl) {
    const url = `${scriptUrl}?id=${encodeURIComponent(certId)}`
    const response = await fetch(url, { method: 'GET', redirect: 'follow' })
    if (response.ok) {
      const data = await response.json()
      if (data && data.valid) {
        return {
          id: data.id || certId,
          type: data.type || 'Certificate',
          studentName: data.studentName || data.name,
          program: data.program || data.course,
          duration: data.duration || 'Completed',
          issueDate: data.issueDate || data.date,
          mentor: data.mentor || 'Shorubenix Info Technology',
          status: 'Verified',
        }
      }
      return null
    }
  }

  return localList.find((c) => c.id.toUpperCase() === certId) || null
}
