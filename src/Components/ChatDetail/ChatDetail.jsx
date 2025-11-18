import React from 'react'
import MessagesList from '../MessagesList/MessagesList'
import CreateNewMessage from '../CreateNewMessage/CreateNewMessage'
import './ChatDetail.css'

const ChatDetail = ({chatDetail, createNewMessage}) => {
    
  return (
  <div className="chat-detail-container">
      
      <div className="chat-header">
        <img 
          src={chatDetail.profile_picture} 
          alt={chatDetail.name} 
          className="chat-avatar" 
        />
        <h2>{chatDetail.name}</h2>
      </div>

      <div className="messages-scroll">
        <MessagesList messages={chatDetail.messages} />
      </div>

      <div className="message-fixed-bar">
        <CreateNewMessage createNewMessage={createNewMessage} />
      </div>

  </div>
)

}

export default ChatDetail