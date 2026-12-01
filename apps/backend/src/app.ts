import express from 'express'

const app = express()

app.get('/api/hello', (_req, res) => {
  res.json({ message: 'Hello from ECS backend' })
})

app.get('/health', (_req, res) => {
  res.status(200).send('ok')
})

app.get('/api/version', (_req, res) => {
  res.type('text/plain').send(process.env.COMMIT_SHA ?? 'dev')
})

export default app
