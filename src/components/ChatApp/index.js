import {useState, useEffect, useRef} from 'react'
import MessageList from '../MessageList'
import MessageInput from '../MessageInput'
import './index.css'

function ChatApp() {
  const [messages, setMessages] = useState([
    {id: 1, user: 'Alice', text: 'Hi there!'},
    {id: 2, user: 'Bob', text: 'Hello! How are you?'},
  ])
  const [user] = useState('You')
  const messagesEndRef = useRef(null)

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({behavior: 'smooth'})
  }, [messages])

  const sendMessage = text => {
    if (!text.trim()) return
    const newMessage = {id: Date.now(), user, text}
    setMessages(prev => [...prev, newMessage])
  }

  return (
    <div className="chatapp">
      <h2>React Chat Application</h2>
      <MessageList messages={messages} currentUser={user} />
      <div ref={messagesEndRef} />
      <MessageInput sendMessage={sendMessage} />
    </div>
  )
}

export default ChatApp
