import { useEffect, useRef, useState } from 'react'
import { Activity, AudioLines, BookText, CircleHelp, Clock3, Mic, MicOff, Radio, Send, ShieldCheck, Volume2, X } from 'lucide-react'
import { createRecognition, speak, type RecognitionLike } from './speech'
import { handleCommand } from './commands'

type Message = { id: number; role: 'user' | 'assistant'; text: string }
type Mode = 'button' | 'wake'

export default function App() {
  const [mode, setMode] = useState<Mode>('button')
  const [listening, setListening] = useState(false)
  const [wakeEnabled, setWakeEnabled] = useState(false)
  const [input, setInput] = useState('')
  const [status, setStatus] = useState('Tayyor')
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: 'assistant', text: 'Assalomu alaykum! Men OVOZ 0.1 prototipiman. “Yordam” deb ayting yoki yozing.' },
  ])
  const recognitionRef = useRef<RecognitionLike | null>(null)
  const listeningRef = useRef(false)
  const wakeRef = useRef(false)
  const modeRef = useRef<Mode>('button')
  const nextId = useRef(2)

  useEffect(() => { modeRef.current = mode }, [mode])
  useEffect(() => { wakeRef.current = wakeEnabled }, [wakeEnabled])

  function addMessage(role: Message['role'], text: string) {
    setMessages(prev => [...prev, { id: nextId.current++, role, text }])
  }

  function process(text: string) {
    addMessage('user', text)
    const result = handleCommand(text)
    addMessage('assistant', result.reply)
    speak(result.reply)
    if (result.action && result.url) {
      window.setTimeout(() => window.open(result.url, '_blank', 'noopener,noreferrer'), 500)
    }
    setStatus('Buyruq bajarildi yoki qayta ishladi')
  }

  function stopListening() {
    listeningRef.current = false
    setListening(false)
    recognitionRef.current?.stop()
    setStatus('Tinglash to‘xtatildi')
  }

  function startListening(selectedMode: Mode) {
    const recognition = createRecognition()
    if (!recognition) {
      setStatus('Bu brauzer ovozli tanishni qo‘llamaydi. Chrome brauzerida sinab ko‘ring yoki matn kiriting.')
      return
    }
    recognitionRef.current?.stop()
    recognitionRef.current = recognition
    listeningRef.current = true
    setMode(selectedMode)
    setListening(true)
    setStatus(selectedMode === 'wake' ? '“OVOZ” chaqiruv so‘zini kutyapman…' : 'Sizni tinglayapman…')
    recognition.onresult = event => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0]?.transcript?.trim()
        if (!transcript) continue
        if (modeRef.current === 'wake') {
          const normalized = transcript.toLocaleLowerCase('uz-UZ')
          const index = normalized.indexOf('ovoz')
          if (!wakeRef.current && index >= 0) {
            wakeRef.current = true
            setWakeEnabled(true)
            const remainder = transcript.slice(index + 4).trim()
            if (remainder) {
              process(remainder)
              wakeRef.current = false
              setWakeEnabled(false)
              setStatus('“OVOZ” rejimi faol. Yana chaqirishingiz mumkin.')
            } else {
              setStatus('Eshitdim! Endi buyruqni ayting.')
              speak('Eshitaman. Buyruqni ayting.')
            }
          } else if (wakeRef.current) {
            process(transcript)
            wakeRef.current = false
            setWakeEnabled(false)
            setStatus('“OVOZ” rejimi faol. Yana chaqirishingiz mumkin.')
          }
        } else {
          process(transcript)
          stopListening()
        }
      }
    }
    recognition.onerror = event => {
      setStatus(`Ovoz tanish xatosi: ${event.error || 'noma’lum xato'}. Ruxsatlarni tekshiring.`)
    }
    recognition.onend = () => {
      if (listeningRef.current && modeRef.current === 'wake') {
        try { recognition.start() } catch { setStatus('Tinglash to‘xtadi. Qayta faollashtiring.') }
      } else if (modeRef.current === 'button') {
        listeningRef.current = false
        setListening(false)
      }
    }
    try { recognition.start() } catch {
      setListening(false)
      listeningRef.current = false
      setStatus('Mikrofonni ishga tushirib bo‘lmadi. Qayta urinib ko‘ring.')
    }
  }

  function sendText() {
    const value = input.trim()
    if (!value) return
    setInput('')
    process(value)
  }

  function clearChat() {
    setMessages([{ id: nextId.current++, role: 'assistant', text: 'Suhbat tozalandi. Yangi buyruq berishingiz mumkin.' }])
  }

  useEffect(() => () => {
    listeningRef.current = false
    recognitionRef.current?.stop()
    window.speechSynthesis?.cancel()
  }, [])

  const notes = JSON.parse(localStorage.getItem('ovoz-notes') || '[]') as string[]
  const reminders = JSON.parse(localStorage.getItem('ovoz-reminders') || '[]') as string[]

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><AudioLines size={22}/></span><span>OVOZ<small>VOICE TECHNOLOGY</small></span></a>
        <div className="top-status"><span className="live-dot"/><span>PROTOTYPE 0.1</span></div>
      </header>

      <section className="hero">
        <div className="eyebrow"><span/> O‘ZBEKCHA OVOZLI YORDAMCHI</div>
        <h1>Gapiring. <span>OVOZ</span><br/>tushunadi.</h1>
        <p className="hero-copy">O‘zbek tilidagi ovozli buyruqlarni qabul qiluvchi va kundalik raqamli vazifalarda yordam beruvchi prototip.</p>
      </section>

      <section className="workspace">
        <div className="assistant-panel">
          <div className="panel-head"><div><span className="panel-kicker">OVOZ ASSISTANT</span><h2>Sizni tinglayapman</h2></div><span className="secure"><ShieldCheck size={15}/> Mahalliy prototip</span></div>
          <div className={`orb-wrap ${listening ? 'is-listening' : ''}`}>
            <div className="orb-ring ring-one"/><div className="orb-ring ring-two"/>
            <button className="mic-button" onClick={() => listening ? stopListening() : startListening('button')} aria-label={listening ? 'Tinglashni to‘xtatish' : 'Gapirish'}>
              {listening ? <MicOff size={34}/> : <Mic size={34}/>}
            </button>
          </div>
          <div className="status-line"><span className={listening ? 'status-pulse' : 'status-dot'}/>{status}</div>
          <div className="mode-switch">
            <button className={mode === 'button' ? 'mode active' : 'mode'} onClick={() => { stopListening(); setMode('button') }}><Mic size={16}/> Tugma orqali</button>
            <button className={mode === 'wake' ? 'mode active' : 'mode'} onClick={() => { setMode('wake'); startListening('wake') }}><Radio size={16}/> “OVOZ” chaqiruvi</button>
          </div>
          <p className="hint">Chaqiruv rejimida sahifa ochiq va mikrofon ruxsati faol bo‘lishi kerak.</p>
          <div className="text-entry"><input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendText()} placeholder="Yoki buyruqni shu yerga yozing…"/><button onClick={sendText} aria-label="Yuborish"><Send size={18}/></button></div>
        </div>

        <aside className="side-column">
          <div className="mini-card"><div className="mini-icon"><Activity size={18}/></div><div><span>TIZIM HOLATI</span><strong>{listening ? 'Tinglamoqda' : 'Tayyor'}</strong></div><span className="green-dot"/></div>
          <div className="mini-card"><div className="mini-icon"><BookText size={18}/></div><div><span>SAQLANGAN QAYDLAR</span><strong>{notes.length} ta qayd</strong></div></div>
          <div className="mini-card"><div className="mini-icon"><Clock3 size={18}/></div><div><span>ESLATMALAR</span><strong>{reminders.length} ta eslatma</strong></div></div>
          <div className="help-card"><div className="help-title"><CircleHelp size={18}/> Sinab ko‘ring</div><p>“Salom”, “Soat necha?”, “Bugun sana”, “Qayd yoz Pythonni o‘rganish”, “Google saytini och”, “Yordam”.</p></div>
        </aside>
      </section>

      <section className="conversation">
        <div className="conversation-head"><div><span className="panel-kicker">LIVE SESSION</span><h2>Suhbat tarixi</h2></div><button className="clear-btn" onClick={clearChat}><X size={15}/> Tozalash</button></div>
        <div className="messages">
          {messages.map(message => <div className={`message ${message.role}`} key={message.id}><div className="message-avatar">{message.role === 'assistant' ? <AudioLines size={16}/> : 'S'}</div><div><span className="message-role">{message.role === 'assistant' ? 'OVOZ' : 'SIZ'}</span><p>{message.text}</p></div></div>)}
        </div>
      </section>
      <footer><span>OVOZ 0.1.0 · Tajriba prototipi</span><span><Volume2 size={14}/> Ovozli javob brauzer imkoniyatlariga bog‘liq</span></footer>
    </main>
  )
}