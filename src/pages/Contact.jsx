import { useState } from 'react'
import { supabase } from '../supabase'

function Contact() {
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)

    // Hidden field that people never see. If it is filled in, it is a bot.
    if (fields.get('website')) return

    const contact = {
      name: fields.get('name').trim(),
      email: fields.get('email').trim(),
      message: fields.get('message').trim(),
    }

    if (!contact.name || !contact.message) {
      setStatus('Please fill in your name and message.')
      return
    }

    if (!supabase) {
      setStatus('The form is not available right now.')
      return
    }

    setSending(true)
    setStatus('')

    // No .select() here: visitors can add rows but cannot read them.
    const { error } = await supabase.from('contacts').insert(contact)

    setSending(false)

    if (error) {
      console.error(error)
      setStatus('Sorry, your message could not be sent. Please try again.')
      return
    }

    form.reset()
    setStatus('Thank you. Your message has been sent.')
  }

  return (
    <section className="contact">
      <h1>Contact me</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" type="text" autoComplete="name" maxLength={100} required />
        </label>

        <label>
          Email
          <input name="email" type="email" autoComplete="email" maxLength={200} required />
        </label>

        <label>
          Message
          <textarea name="message" rows={5} maxLength={2000} required />
        </label>

        <input
          className="hp"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <button className="button" type="submit" disabled={sending}>
          {sending ? 'Sending...' : 'Send message'}
        </button>
      </form>

      <p role="status">{status}</p>
    </section>
  )
}

export default Contact
