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
  // 故障注入演练：仅生产环境（systemd 设置 NODE_ENV=production）返回 503，
  // CI 测试环境仍返回 200，确保构建通过、在部署后健康检查阶段才失败
  if (process.env.NODE_ENV === 'production') {
    return res.status(503).send('unhealthy')
  }
  res.status(200).send('ok')
})

app.get('/api/version', (_req, res) => {
  res.type('text/plain').send(readVersion())
})

export default app
