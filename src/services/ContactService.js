import contacts from "../data/contacts_data"

function getContacts() {
  // devolver una copia profunda para evitar mutaciones compartidas
  return contacts.map(c => ({
    ...c,
    messages: [...c.messages]
  }))
}

function getContactById(contact_id) {
  const contact_found = contacts.find(
    contact => Number(contact.id) === Number(contact_id)
  )

  if (!contact_found) return null

  // también devolver copia aquí
  return {
    ...contact_found,
    messages: [...contact_found.messages]
  }
}

export { getContacts, getContactById }
