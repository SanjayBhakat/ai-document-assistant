import { useRef, useState } from 'react'
import { ArrowUp, BookOpen, FileText, LoaderCircle, Paperclip, Sparkles, Trash2 } from 'lucide-react'
import { askQuestion, uploadPdf } from './services/api.js'

const starterPrompts = ['Summarize the key points', 'What are the main dates?', 'Explain the most important section']

export default function App() {
  const inputRef = useRef(null)
  const fileRef = useRef(null)
  const [messages, setMessages] = useState([])
  const [documents, setDocuments] = useState([])
  const [question, setQuestion] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleUpload(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setError('')
    setBusy(true)
    try {
      const result = await uploadPdf(file)
      setDocuments((current) => [...current, result])
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function handleAsk(value = question) {
    const text = value.trim()
    if (!text || busy) return
    setMessages((current) => [...current, { role: 'user', text }])
    setQuestion('')
    setError('')
    setBusy(true)
    try {
      const result = await askQuestion(text)
      setMessages((current) => [...current, { role: 'assistant', text: result.answer, sources: result.sources || [] }])
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
      inputRef.current?.focus()
    }
  }

  function clearChat() { setMessages([]); setError('') }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#top"><span className="brand-mark"><BookOpen size={19} /></span><span>papertrail<span className="brand-ai"> AI</span></span></a>
        <button className="new-chat" onClick={clearChat}><Sparkles size={16} /> New conversation</button>
        <div className="side-label">YOUR LIBRARY</div>
        <button className="upload-card" onClick={() => fileRef.current?.click()}>
          <span className="upload-icon"><Paperclip size={17} /></span>
          <span><strong>Add a document</strong><small>PDF files up to 20 MB</small></span>
        </button>
        <input ref={fileRef} type="file" accept="application/pdf,.pdf" hidden onChange={handleUpload} />
        <div className="side-label docs-label">DOCUMENTS <span>{documents.length}</span></div>
        <div className="document-list">
          {documents.map((doc) => <div className="document-item" key={doc.documentId}><FileText size={16} /><span title={doc.filename}>{doc.filename}</span></div>)}
          {documents.length === 0 && <p className="empty-docs">Your uploaded PDFs will appear here.</p>}
        </div>
        <div className="sidebar-bottom"><span className="status-dot" /> Private workspace</div>
      </aside>

      <main className="main-panel" id="top">
        <header className="topbar"><span>DOCUMENT ASSISTANT</span><div className="topbar-right"><span className="secure-pill">●&nbsp; AI workspace</span></div></header>
        <section className={`conversation ${messages.length ? 'has-messages' : ''}`}>
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon"><Sparkles size={22} /></div>
              <p className="eyebrow">YOUR DOCUMENTS, UNDERSTOOD</p>
              <h1>A little clarity<br />goes a long way.</h1>
              <p className="welcome-copy">Upload a PDF and ask questions. Get grounded answers with references back to the source.</p>
              {documents.length === 0 ? <button className="primary-button" onClick={() => fileRef.current?.click()}><Paperclip size={16} /> Upload your first PDF</button> : <div className="suggestion-list">{starterPrompts.map((prompt) => <button key={prompt} onClick={() => handleAsk(prompt)}>{prompt}<span>↗</span></button>)}</div>}
              {documents.length > 0 && <div className="ready-note"><span className="status-dot" /> {documents.length} document{documents.length === 1 ? '' : 's'} ready to explore</div>}
            </div>
          ) : (
            <div className="message-list">
              {messages.map((message, index) => <article className={`message ${message.role}`} key={`${index}-${message.role}`}>
                <div className="avatar">{message.role === 'assistant' ? <Sparkles size={15} /> : 'S'}</div>
                <div className="message-body"><div className="message-label">{message.role === 'assistant' ? 'PAPERTRAIL AI' : 'YOU'}</div><p>{message.text}</p>
                  {message.sources?.length > 0 && <div className="sources"><span className="source-heading">SOURCES</span>{message.sources.map((source, i) => <div className="source-card" key={`${source.filename}-${source.page}-${i}`}><FileText size={14} /><span><strong>{source.filename}</strong><small>Page {source.page ?? '—'} · {source.excerpt}</small></span></div>)}</div>}
                </div>
              </article>)}
              {busy && <div className="thinking"><LoaderCircle className="spin" size={17} /> Finding the useful bits…</div>}
            </div>
          )}
        </section>

        {error && <div className="error-banner" role="alert">{error}</div>}
        <div className="composer-wrap">
          <form className="composer" onSubmit={(event) => { event.preventDefault(); handleAsk() }}>
            <input ref={inputRef} value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={documents.length ? 'Ask something about your documents…' : 'Upload a PDF to get started…'} disabled={busy || documents.length === 0} />
            <button className="attach-button" type="button" aria-label="Upload PDF" onClick={() => fileRef.current?.click()}><Paperclip size={17} /></button>
            <button className="send-button" type="submit" aria-label="Send question" disabled={busy || !question.trim() || documents.length === 0}><ArrowUp size={18} /></button>
          </form>
          <p className="disclaimer">AI can make mistakes. Check important details against the original document.</p>
        </div>
      </main>
    </div>
  )
}
