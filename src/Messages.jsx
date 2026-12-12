import { useEffect, useState } from 'react'
import { supabase } from './supabase'

function Messages() {
  const [messages, setMessages] = useState([])
  const [status, setStatus] = useState(
    supabase ? 'Loading messages...' : 'Database is not configured.',
  )

  useEffect(() => {
    if (!supabase) return

    supabase
      .from('messages')
      .select('id, name, message')
      .order('id')
      .then(({ data, error }) => {
        if (error) {
          console.error(error)
          setStatus('Could not load messages.')
          return
        }
        setMessages(data)
        setStatus(data.length ? '' : 'No messages yet.')
      })
  }, [])

  return (
    <section className="messages">
      <h2>Messages</h2>
      {status && <p>{status}</p>}
      <ul>
        {messages.map((item) => (
          <li key={item.id}>
            <strong>{item.name}:</strong> {item.message}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Messages
