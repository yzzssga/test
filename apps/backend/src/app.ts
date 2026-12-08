import express from 'express'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

function readVersion(): string {
  if (process.env.COMMIT_SHA) return process.env.COMMIT_SHA
  try {
    const here = dirname(fileURLToPath(import.meta.url))
    return readFileSync(join(here, 'version.txt'), 'utf8').trim()
  } catch {
    return 'dev'
  }
}

const app = express()

app.get('/api/hello', (_req, res) => {
  res.json({ message: 'Hello from ECS backend' })
})

app.get('/health', (_req, res) => {
  // 故障注入演练：临时返回 503，验证健康检查失败时自动回滚
  res.status(503).send('unhealthy')
})

app.get('/api/version', (_req, res) => {
  res.type('text/plain').send(readVersion())
})

export default app
