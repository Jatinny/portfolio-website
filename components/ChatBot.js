import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SUGGESTIONS = [
  'Introduce yourself',
  'Tech stack?',
  'Key achievements?',
  'Current role?',
]

function renderContent(content) {
  const lines = content.split('\n')
  const elements = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (!line.trim()) {
      i++
      continue
    }

    if (line.trim().startsWith('- ')) {
      const bullets = []
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        bullets.push(lines[i].trim().slice(2))
        i++
      }
      elements.push(
        <ul key={i} className="msg-list">
          {bullets.map((b, j) => (
            <li key={j}>{parseBold(b)}</li>
          ))}
        </ul>
      )
    } else {
      elements.push(<p key={i}>{parseBold(line)}</p>)
      i++
    }
  }

  return elements
}

function parseBold(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part
  )
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm Jatin's AI assistant. Ask me anything about his career, skills, or projects." }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEnd = useRef(null)

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async (text) => {
    const userMsg = text.trim()
    if (!userMsg) return

    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: userMsg, history: messages })
      })

      const data = await res.json()

      if (res.ok) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }])
      } else {
        const errorMsg = data.details?.error || data.error || 'An error occurred'
        setMessages(prev => [...prev, { role: 'assistant', content: `⚠️ ${errorMsg}` }])
      }
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: '❌ Connection error. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    send(input)
  }

  const isFirstMessage = messages.length === 1

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="chatbot-modal"
          >
            <div className="chatbot-header">
              <div>
                <h3>💬 Jatin's AI Assistant</h3>
                <p className="chatbot-subtitle">Ask about career, skills & projects</p>
              </div>
              <button onClick={() => setOpen(false)} className="close-btn">✕</button>
            </div>

            <div className="chatbot-messages">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 }}
                  className={`message ${msg.role}`}
                >
                  <div className="message-content">
                    {renderContent(msg.content)}
                  </div>
                </motion.div>
              ))}

              {isFirstMessage && !loading && (
                <div className="suggestions">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} className="suggestion-chip" onClick={() => send(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="message assistant">
                  <div className="message-content typing">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              )}
              <div ref={messagesEnd} />
            </div>

            <form onSubmit={handleSubmit} className="chatbot-input">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Java, AWS, projects..."
                disabled={loading}
              />
              <button type="submit" disabled={loading || !input.trim()}>↑</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="chatbot-toggle"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="Chat with Jatin's AI Assistant"
      >
        💬
      </motion.button>
    </>
  )
}
