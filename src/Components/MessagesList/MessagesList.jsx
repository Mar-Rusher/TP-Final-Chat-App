import React from 'react'
import './MessagesList.css'

const MessagesList = ({ messages }) => {
  return (
    <div className="messages-container">
      {messages.length === 0 ? (
        <span>Aún no has chateado, envía un mensaje para hacerlo</span>
      ) : (
        messages.map(message => (
          <div
            key={message.id}
            className={
              message.author_id === 50
                ? 'msg-bubble msg-me'
                : 'msg-bubble msg-them'
            }
          >
            <p className="msg-content">{message.content}</p>
            <span className="msg-time">{message.created_at}</span>
          </div>
        ))
      )}
    </div>
  )
}

export default MessagesList
