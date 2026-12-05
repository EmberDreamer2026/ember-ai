import { useEffect, useRef, useState } from 'react'
import './App.css'
import avatar from './assets/ember-avatar.jpg'

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

const settingItems = [
  { id: 'general', icon: '⚙', label: '通用设置' },
  { id: 'models', icon: '🧠', label: '模型管理' },
  { id: 'personas', icon: '👤', label: '人格管理' },
  { id: 'memory', icon: '💾', label: '记忆管理' },
  { id: 'plugins', icon: '🧩', label: '插件管理' },
  { id: 'security', icon: '🛡', label: '隐私与安全' },
  { id: 'about', icon: 'ⓘ', label: '关于 Ember AI' },
]

function App() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState<'chat' | 'settings'>('chat')
  const [activeSetting, setActiveSetting] = useState('general')
const [theme, setTheme] = useState(
    () => localStorage.getItem('ember-theme') || 'dark'
  )
  const [language, setLanguage] = useState(
    () => localStorage.getItem('ember-language') || '简体中文'
  )
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    })
  }, [messages, loading])
useEffect(() => {
    localStorage.setItem('ember-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    localStorage.setItem('ember-language', language)
    document.documentElement.lang =
      language === 'English' ? 'en' : 'zh-CN'
  }, [language])

  async function sendMessage() {
    const text = message.trim()
    if (!text || loading) return

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: text },
    ])

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: text }),
      })

      if (!response.ok) {
        throw new Error('服务器返回错误')
      }

      const data: { reply: string } = await response.json()

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: '连接后端失败，请检查后端服务是否正在运行。',
        },
      ])
    } finally {
      setLoading(false)
    }
  }
function renderSettingContent() {
    switch (activeSetting) {
      case 'general':
        return (
          <>
            <h2>通用设置</h2>
            <p className="settings-description">
              自定义 Ember AI 的基本使用体验。
            </p >

            <div className="settings-card">
              <div>
                <h3>界面主题</h3>
                <p>选择你喜欢的应用外观。</p >
              </div>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
               <option value="dark">深色</option>
               <option value="light">浅色</option>
              </select>
            </div>

            <div className="settings-card">
              <div>
                <h3>界面语言</h3>
                <p>选择 Ember AI 使用的语言。</p >
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option>简体中文</option>
                <option>English（适配待完善）</option>
              </select>
            </div>

            <div className="settings-card">
              <div>
                <h3>应用版本</h3>
                <p>当前正在运行的 Ember AI 版本。</p >
              </div>
              <span className="settings-value">0.1.0</span>
            </div>
          </>
        )

      case 'models':
        return (
          <>
            <h2>模型管理</h2>
            <p className="settings-description">
              管理 AI 服务商、模型配置和默认模型。
            </p >

            <div className="settings-card">
              <div>
                <h3>模型配置</h3>
                <p>添加 OpenAI、Gemini 或其他兼容服务。</p >
              </div>
              <span className="settings-status">即将开发</span>
            </div>

            <div className="settings-card">
              <div>
                <h3>默认模型</h3>
                <p>选择新对话默认使用的模型。</p >
              </div>
              <span className="settings-status">尚未配置</span>
            </div>

            <div className="settings-card">
              <div>
                <h3>连接测试</h3>
                <p>测试服务商地址、密钥和模型是否可用。</p >
              </div>
              <span className="settings-status">即将开发</span>
            </div>
          </>
        )

      case 'personas':
      case 'memory':
      case 'plugins':
      case 'security':
        return (
          <>
            <h2>
              {settingItems.find(
                (item) => item.id === activeSetting
              )?.label}
            </h2>
            <p className="settings-description">
              这里将用于管理 Ember AI 的相关功能。
            </p >

            <div className="settings-card">
              <div>
                <h3>功能正在规划中</h3>
                <p>我们会在后续版本逐步实现这里的功能。</p >
              </div>
              <span className="settings-status">规划中</span>
            </div>
          </>
        )

      case 'about':
        return (
          <>
            <h2>关于 Ember AI</h2>
            <p className="settings-description">
              一个开放、可扩展的 AI Agent 工作空间。
            </p >

            <div className="settings-card">
              <div>
                <h3>项目名称</h3>
                <p>Ember AI</p >
              </div>
            </div>

            <div className="settings-card">
              <div>
                <h3>当前版本</h3>
                <p>0.1.0</p >
              </div>
            </div>

            <div className="settings-card">
              <div>
                <h3>开源协议</h3>
                <p>Apache License 2.0</p >
              </div>
            </div>

            <div className="settings-card">
              <div>
                <h3>项目仓库</h3>
                <a
                  href=" "
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub · Ember AI
                </a >
              </div>
            </div>
          </>
        )

      default:
        return null
    }
  }
return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">🔥 Ember AI</div>

        <button
          className="new-chat"
          onClick={() => {
            setPage('chat')
            setMessages([])
            setMessage('')
          }}
        >
          ＋ 新建对话
        </button>

        <div className="sidebar-title">最近对话</div>
        <div className="chat-item">欢迎使用 Ember AI</div>

        <div className="sidebar-bottom">
          <button
            className={page === 'settings' ? 'active' : ''}
            onClick={() => setPage('settings')}
          >
            ⚙ 设置
          </button>
          <p>Ember AI · 0.1.0</p >
        </div>
      </aside>

      <main className="main">
        {page === 'chat' ? (
          <>
            <header className="topbar">
              <span>新对话</span>
              <button>选择模型 ▾</button>
            </header>

            <section
              className={
                messages.length === 0 ? 'welcome' : 'chat-messages'
              }
            >
              {messages.length === 0 ? (
                <>
                  <div className="welcome-icon">
                    < img src={avatar} alt="Ember AI 看板娘" />
                  </div>

                  <h1>你好，欢迎来到 Ember AI</h1>

                  <p>
                    让每一个 AI 都拥有连续的记忆、独特的人格，
                    以及属于自己的时间与故事。
                  </p >
                </>
              ) : (
                <>
                  {messages.map((item, index) => (
                    <div
                      className={`message-row ${item.role}`}
                      key={index}
                    >
                      {item.role === 'assistant' && (
                        <img
                          className="avatar"
                          src={avatar}
                          alt="Ember AI"
                        />
                      )}

                      <div className="message-body">
                        <div className="message-name">
                          {item.role === 'assistant' ? 'Ember AI' : '你'}
                        </div>

                        <div className="message-bubble">
                          {item.content}
                        </div>
                      </div>

                      {item.role === 'user' && (
                        <div className="user-avatar">你</div>
                      )}
                    </div>
                  ))}

                  {loading && (
                    <div className="message-row assistant">
                      <img
                        className="avatar"
                        src={avatar}
                        alt="Ember AI"
                      />

                      <div className="message-body">
                        <div className="message-name">Ember AI</div>
                        <div className="message-bubble">
                          正在回复……
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              <div ref={bottomRef} />
            </section>
<div className="input-area chat-input-area">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    sendMessage()
                  }
                }}
                placeholder="向 Ember AI 发送消息..."
                rows={2}
              />

              <button
                className="send-button"
                onClick={sendMessage}
                disabled={loading}
              >
                {loading ? '…' : '↑'}
              </button>
            </div>

            <footer>
              AI 生成的内容可能不准确，请注意核实。
            </footer>
          </>
        ) : (
          <div className="settings-page">
            <header className="topbar">
              <span>设置中心</span>
              <button onClick={() => setPage('chat')}>
                返回聊天
              </button>
            </header>

            <div className="settings-layout">
              <nav className="settings-nav">
                {settingItems.map((item) => (
                  <button
                    key={item.id}
                    className={
                      activeSetting === item.id ? 'selected' : ''
                    }
                    onClick={() => setActiveSetting(item.id)}
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </nav>

              <section className="settings-content">
                {renderSettingContent()}
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
