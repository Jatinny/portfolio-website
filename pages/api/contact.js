export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error: 'Only POST allowed'})
  const { name, email, message } = req.body || {}
  // Basic validation
  if (!name || !email || !message) return res.status(400).json({error:'Missing fields'})

  // In a real site, integrate with an email provider here (SendGrid, SES, etc.).
  // For now, log to server console and return success.
  console.log('Contact form submission:', { name, email, message })

  return res.status(200).json({ status: 'ok' })
}
