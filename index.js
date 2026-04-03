const express = require('express')
const fetch = require('node-fetch')

const app = express()
app.use(express.json())
app.use(express.text())

const TARGET = 'https://transport-erp-virid.vercel.app/api/webhooks/ul'

app.post('/api/webhooks/ul', async (req, res) => {
  try {
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body)
    
    const response = await fetch(TARGET, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': req.headers['authorization'] || '',
      },
      body: body,
    })
    
    const data = await response.json()
    res.status(response.status).json(data)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

app.get('/api/webhooks/ul', (req, res) => {
  res.json({ status: 'active', proxy: 'ul-proxy' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`))
