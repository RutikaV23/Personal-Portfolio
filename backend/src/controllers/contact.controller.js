const pool = require('../config/db')

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

async function createContact(req, res) {
  try {
    const name = String(req.body?.name ?? '').trim()
    const email = String(req.body?.email ?? '').trim()
    const subject = String(req.body?.subject ?? '').trim()
    const message = String(req.body?.message ?? '').trim()

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      })
    }

    if (!EMAIL_PATTERN.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'A valid email address is required',
      })
    }

    await pool.query(
      'INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
      [name, email, subject, message],
    )

    return res.status(201).json({
      success: true,
      message: 'Message sent successfully',
    })
  } catch (err) {
    console.error('Failed to save contact message:', err)
    return res.status(500).json({
      success: false,
      message: 'Failed to send message',
    })
  }
}

module.exports = { createContact }
