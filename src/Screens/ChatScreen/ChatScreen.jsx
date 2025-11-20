import React, { useEffect, useState } from 'react'
import ChatList from '../../Components/ChatList/ChatList'
import { getContacts } from '../../services/ContactService'
import { useParams } from 'react-router-dom'
import ChatDetail from '../../Components/ChatDetail/ChatDetail'
import AddNewContact from '../../Components/AddNewContact/AddNewContact'
import SearchBar from '../../Components/SearchBar/SearchBar'
import './ChatScreen.css'

const ChatScreen = () => {

  const [contacts, setContacts] = useState(null)
  const [loading, setLoading] = useState(false)
  const [chatDetail, setChatDetail] = useState(null)
  const { chat_id } = useParams()
  const [searchTerm, setSearchTerm] = useState("")

  function handleSearch(value) {
    setSearchTerm(value.toLowerCase());
  }

  const filteredContacts = contacts
    ? contacts.filter(c => c.name.toLowerCase().includes(searchTerm))
    : []

  function clearSearch() {
  setSearchTerm("");
  }
  
  // Cargar contactos (solo la primera vez)
  function loadContacts() {
    setLoading(true)

    setTimeout(() => {
      const contacts = getContacts()
      setContacts(contacts)
      setLoading(false)
    }, 2000)
  }


  function addNewContact(newContact) {
    // completar todos los campos necesarios aquí si falta alguno
    const contactToAdd = {
      ...newContact,
      is_connected: true,
      user_id: contacts.length + 1,  // si usas user_id igual que id
      messages: []
    }

    setContacts(prev => [...prev, contactToAdd])
  }


  // Crear nuevo mensaje en el chat seleccionado
  function createNewMessage(message) {

    // obtener contacto actualizado
    const current = contacts.find(
      c => Number(c.id) === Number(chat_id)
    )

    const new_message = {
      id: current.messages.length + 1,
      content: message,
      author_id: 50,
      author_name: 'Cosme Fulanito',
      created_at: 'Hoy',
      status: 'VIEWED'
    }

    // actualizar solo el chat seleccionado
    setContacts(prev =>
      prev.map(chat =>
        Number(chat.id) === Number(chat_id)
          ? { ...chat, messages: [...chat.messages, new_message] }
          : chat
      )
    )

    // respuesta automática despues de 2 segundos
    setTimeout(() => sendAutomaticMessage(Number(chat_id)), 2000)
  }


  // Respuesta automática usando datos ACTUALIZADOS
  function sendAutomaticMessage(contactId) {

    setContacts(prev => {
      const current = prev.find(
        c => Number(c.id) === Number(contactId)
      )

      const new_message = {
        id: current.messages.length + 1,
        content: 'Tu mensaje fue recibido',
        author_id: current.user_id,
        author_name: current.name,
        created_at: 'Hoy',
        status: 'VIEWED'
      }

      return prev.map(chat =>
        Number(chat.id) === Number(contactId)
          ? { ...chat, messages: [...chat.messages, new_message] }
          : chat
      )
    })
  }


  // Cargar chatDetail cuando cambia la URL
  function loadChatDetail() {
    if (contacts && chat_id) {
      const chat_selected = contacts.find(
        contact => Number(contact.id) === Number(chat_id)
      )
      setChatDetail(chat_selected)
    }
  }


  
  // cargar contactos UNA sola vez
  useEffect(loadContacts, [])

  // cuando cambia chat_id O contacts → actualizar chatDetail
  useEffect(loadChatDetail, [chat_id, contacts])


  

  return (
    <div className="chat-layout">

      <div className="chat-left">

          {/* Barra de búsqueda */}
          <SearchBar onSearch={handleSearch} />

            {/* Lista scrolleable */}
            <div className="left-scroll">
              {loading ? (
                <span>Cargando contactos…</span>
              ) : (
                contacts && (
                  <ChatList
                    contacts={filteredContacts}
                    clearSearch={clearSearch} 
                  />
                )
              )}
            </div>

          {/* Formulario sticky abajo */}
          <div className="left-add-sticky">
            {!loading && (
              <AddNewContact addNewContact={addNewContact} />
            )}
          </div>

      </div>
      

      {/* PANEL DERECHO */}
      <div className="chat-right">
        {!loading && (
          !chat_id
            ? <h2>Aún no has seleccionado ningún chat</h2>
            : chatDetail &&
              <ChatDetail
                chatDetail={chatDetail}
                createNewMessage={createNewMessage}
              />
        )}
      </div>

    </div>
  )
}

export default ChatScreen
