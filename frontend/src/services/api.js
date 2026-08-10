const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export async function sendContactMessage(payload) {
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('Network error. Please check your connection and try again.')
  }

  let result = null
  try {
    result = await response.json()
  } catch {
    result = null
  }

  if (!response.ok || !result || result.success !== true) {
    throw new Error('Something went wrong. Please try again.')
  }

  return result
}
