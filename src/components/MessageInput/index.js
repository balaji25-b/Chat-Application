import {useState} from 'react'
import './index.css'

function MessageInput({sendMessage}) {
  const [input, setInput] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    sendMessage(input)
    setInput('')
  }

  return (
    <form className="message-form" onSubmit={handleSubmit}>
      <input
        className="message-input"
        type="text"
        placeholder="Type your message..."
        value={input}
        onChange={e => setInput(e.target.value)}
        autoComplete="off"
      />
      <button type="submit" className="send-btn">
        Send
      </button>
    </form>
  )
}

export default MessageInput
