import './index.css'

function MessageList({messages, currentUser}) {
  return (
    <ul className="message-list">
      {messages.map(({id, user, text}) => (
        <li
          key={id}
          className={user === currentUser ? 'message sent' : 'message received'}
        >
          <div className="message-user">{user}</div>
          <div className="message-text">{text}</div>
        </li>
      ))}
    </ul>
  )
}

export default MessageList
