import React, { useEffect, useState } from 'react'
import ChatList from '../../Components/ChatList/ChatList'
import { getContacts } from '../../services/ContactService'
import { useParams } from 'react-router'
import ChatDetail from '../../Components/ChatDetail/ChatDetail'

const ChatScreen = () => {

  const [contacts, setContacts] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [ chatDetail, setChatDetail ] = useState(null)
  const {chat_id} = useParams()
  
    function loadContacts () {
      setLoading(true)
      setTimeout(
        () => {
          const contacts = getContacts()
          setContacts(contacts)
          setLoading(false)
        },
        2000
      )
      
      
    }

    function addNewContact (name){
      const new_contact = {
        id: contacts.length + 1,
        user_id: contacts.length + 1,
        name: name,
        profile_picture: 'https://lumiere-a.akamaihd.net/v1/images/character_themuppets_kermit_09279e8e.jpeg',
        last_connection: 'ahora',
        is_connected: true
      }
      setContacts(
        (prev_state) => {
          return [...prev_state, new_contact]
        }
      )
    }

    function loadChatDetail () {
      if(chat_id){
        const chat_selected = 
        contacts.find(contact => Number(contact.id) === chat_id)
        setChatDetail(chat_selected)
      }

    }

    /*Queremos que se cargue loadContacts solamente una vez */
    useEffect(
      loadContacts,
      []
    )

    /*Cada vez que cambie la ruta revisar el chat seleccionado */
    useEffect(
      loadChatDetail,
      [chat_id]
    )

  return (
    <div>
      {/* Panel izquierda con lista de contactos
      */ }
      {
        loading
        ? <span>Cargando contactos....</span>
        : contacts && <ChatList contacts={contacts} addNewContact={addNewContact}/>
      }
      {
        !loading && (!chat_id
        ? <h2>Aun no has seleccionado ningun chat</h2>
        : <ChatDetail chatDetail={chatDetail} />
        )
      }
      

      {/* Panel drecho con el detalle del contacto*/}
    </div>
  )
}

export default ChatScreen