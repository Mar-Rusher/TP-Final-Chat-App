import React from 'react'
import './AddNewContact.css'

const AddNewContact = ({ addNewContact }) => {

  const handleSubmitNewContactForm = (event) => {
    event.preventDefault()
    const formulario = event.target 
    const name_value = formulario.name.value

    // 🔥 GENERAR AVATAR AUTOMÁTICAMENTE (DiceBear)
    const avatarUrl = `https://api.dicebear.com/9.x/lorelei/svg?seed=${encodeURIComponent(name_value)}`

    // 🔥 ENVIAR OBJETO COMPLETO AL COMPONENTE PADRE
    addNewContact({
      id: Date.now(),
      name: name_value,
      last_connection: "Ahora",
      profile_picture: avatarUrl
    })

    formulario.reset()
  }

  return (
    <form className="new-contact-form" onSubmit={handleSubmitNewContactForm}>
      <h3 className="new-contact-title">Nuevo contacto</h3>

      <div className="new-contact-field">
        <label htmlFor="name">Nombre</label>
        <input 
          name="name" 
          id="name" 
          placeholder="Ingrese el nombre del nuevo contacto" 
          required
        />
      </div>

      <button type="submit" className="new-contact-btn">
        Crear contacto
      </button>
    </form>
  )
}

export default AddNewContact
