import { useState } from 'react'

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [status, setStatus] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try{
      const res = await fetch('/api/contact', {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify(form)})
      if (res.ok) { setStatus('sent'); setForm({name:'',email:'',message:''}) }
      else setStatus('error')
    }catch(err){ setStatus('error') }
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Contact</h2>
        <p className="muted">Prefer email? Use the form below or download the CV.</p>

        <form className="contact-form" onSubmit={submit}>
          <label>
            Name
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          </label>
          <label>
            Message
            <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required />
          </label>
          <div style={{marginTop:12}}>
            <button className="btn" type="submit">Send</button>
            <span style={{marginLeft:12}} className="muted">{status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent — I will reply shortly' : status === 'error' ? 'Error sending' : ''}</span>
          </div>
        </form>

        <div style={{marginTop:18}}>
          <p>Email: <a href="mailto:jatinsharma.mdu@gmail.com">jatinsharma.mdu@gmail.com</a></p>
          <p>LinkedIn: <a href="https://www.linkedin.com/in/jatinsharmany" target="_blank" rel="noreferrer">linkedin.com/in/jatinsharmany</a></p>
        </div>
      </div>
    </section>
  )
}
