const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export async function uploadPdf(file) {
  const body = new FormData()
  body.append('file', file)
  const response = await fetch(`${API_BASE}/documents`, { method: 'POST', body })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Upload failed. Is the backend running?')
  return data
}

export async function askQuestion(question) {
  const response = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Could not get an answer.')
  return data
}
