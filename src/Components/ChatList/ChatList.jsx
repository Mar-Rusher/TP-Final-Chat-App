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
              <img width={'50px'} src={contact.profile_picture} alt={contact.name} />
              <h2>{contact.name}</h2>
              <span>Última conexión: {contact.last_connection}</span>
              <hr />
            </Link>
          )
        })}
      </div>

    </div>
  )
}

export default ChatList
