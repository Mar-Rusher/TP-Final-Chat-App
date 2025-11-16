import React, { useEffect } from 'react'
import {getContacts} from '../../services/ContactService'
import contacts from '../../data/contacts_data'
import AddNewContact from '../AddNewContact/AddNewContact'
import { Link } from 'react-router'

const ChatList = ({ contacts, addNewContact }) => {
  
  
    return (
    <div>
        {
            contacts.map(
                (contact) => {
                    return (
                        <Link>
                            <img width={'50px'} src={contact.profile_picture}/>
                            <h2>{contact.name}</h2>
                            <span>Ultima conexion: {contact.last_connection}</span>
                            <br />
                            <hr />
                        </Link>
                    )
                }
            )
        }
        <AddNewContact addNewContact={addNewContact} />
    </div>
  )
}

export default ChatList