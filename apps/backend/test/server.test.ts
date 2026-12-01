import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import app from '../src/app.js'

describe('backend API', () => {
  it('GET /api/hello returns expected message', async () => {
    const res = await request(app).get('/api/hello')
    assert.equal(res.status, 200)
    assert.equal(res.body.message, 'Hello from ECS backend')
  })

  it('GET /health returns ok', async () => {
    const res = await request(app).get('/health')
    assert.equal(res.status, 200)
    assert.equal(res.text, 'ok')
  })
})
