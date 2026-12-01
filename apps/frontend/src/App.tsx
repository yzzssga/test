import { useEffect, useState } from 'react'

type ApiState = {
  message: string
  version: string
  error: string
}

export default function App() {
  const [state, setState] = useState<ApiState>({
    message: '正在加载后端数据…',
    version: 'unknown',
    error: '',
  })

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const [helloRes, versionRes] = await Promise.all([
          fetch('/api/hello', { signal: controller.signal }),
          fetch('/api/version', { signal: controller.signal }),
        ])
        if (!helloRes.ok || !versionRes.ok) throw new Error('HTTP error')
        const hello = (await helloRes.json()) as { message: string }
        const version = await versionRes.text()
        setState({ message: hello.message, version, error: '' })
      } catch (error) {
        if ((error as Error).name === 'AbortError') return
        setState((prev) => ({ ...prev, message: '后端数据加载失败', error: String(error) }))
      }
    }
    void load()
    return () => controller.abort()
  }, [])

  return (
    <main>
      <h1>CI/CD 全栈示例前端</h1>
      <p>构建产物由 GitHub Actions 生成并发布。</p>
      <section>
        <h2>后端消息</h2>
        <p data-testid="message">{state.message}</p>
        <h2>后端版本</h2>
        <p data-testid="version">{state.version}</p>
      </section>
      {state.error && <p role="alert">{state.error}</p>}
    </main>
  )
}
