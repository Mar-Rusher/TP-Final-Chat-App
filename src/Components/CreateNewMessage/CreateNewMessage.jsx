import React from 'react'
import './CreateNewMessage.css'

const CreateNewMessage = ({ createNewMessage }) => {

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.target
    const message_value = form.message.value.trim()

    if (message_value.length === 0) return

    createNewMessage(message_value)
    form.reset()
  }

  return (
    <form className="new-message-form" onSubmit={handleSubmit}>
      <textarea
        name="message"
        id="message"
        className="message-input"
        placeholder="Escribe un mensaje..."
      />

      <button className="send-btn" type="submit">
        Enviar
      </button>
    </form>
  )
}

export default CreateNewMessage
