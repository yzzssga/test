import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import App from '../src/App'

describe('App', () => {
  afterEach(() => cleanup())

  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) =>
        Promise.resolve({
          ok: true,
          json: async () => ({ message: 'Hello from ECS backend' }),
          text: async () => (url.includes('version') ? 'test-sha' : ''),
        }),
      ),
    )
  })

  it('renders the page title', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('CI/CD 全栈示例前端')
  })

  it('shows the message returned by the backend', async () => {
    render(<App />)
    const message = await screen.findByTestId('message')
    expect(message.textContent).toBe('Hello from ECS backend')
  })
})
