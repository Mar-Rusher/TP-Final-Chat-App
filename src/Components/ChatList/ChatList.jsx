import React from 'react'
import { Link, useParams } from 'react-router-dom'
import './ChatList.css'

const ChatList = ({ contacts, clearSearch }) => {

  const { chat_id } = useParams()

  return (
    <div className="chatlist-container">

      {/* LISTA CON SCROLL */}
      <div className="contact-list-scroll">
        {contacts.map(contact => {
          const isActive = Number(chat_id) === Number(contact.id)

          return (
            <Link
              key={contact.id}
              to={`/chat/${contact.id}`}
              className={isActive ? "contact-item active" : "contact-item"}
              onClick={clearSearch} 
            >
              <div className="contact-row">
                <img className="contact-avatar" src={contact.profile_picture} alt={contact.name} />

                <div className="contact-text">
                  <span className="contact-name">{contact.name}</span>
                  <span className="contact-last">{contact.last_connection}</span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

    </div>
  )
}

export default ChatList
