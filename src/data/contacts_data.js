/*
Cada contacto tiene una mensajeria individual

Estructura de datos de nuestra app de chat

[
  {
    id,
    user_id, -> id del usuario con el que estamos contactados
    name, -> nombre del usuario
    profile_picture, -> La imagen de perfil del usuario
    last_connection: 'hoy 14:50',
    is_connected: false,
    messages: [
        {
            id,
            content,
            author_id,
            created_at,
            status: 'VIEWED'     
        }
    ]
  }
]
*/

const contacts = [
    {
        id: 1,
        user_id: 1,
        name: 'Kermit',
        profile_picture: 'https://lumiere-a.akamaihd.net/v1/images/character_themuppets_kermit_09279e8e.jpeg',
        last_connection: 'hoy 14:50',
        is_connected: false,
        messages: [
                {
                    id: 1,
                    content: 'Hola, que tal',
                    author_id: 1,
                    created_at: 'hoy',
                    status: 'VIEWED'     
                }
        ]
    },
    {
        id: 2,
        user_id: 2,
        name: 'Sapo Pepe',
        profile_picture: 'https://i.pinimg.com/736x/a9/73/26/a97326d0f7e8fc0a013c8744c9486e53.jpg',
        last_connection: 'hoy 18:10',
        is_connected: false,
        messages: [
                {
                    id: 2,
                    content: 'Todo bien',
                    author_id: 2,
                    created_at: 'hoy',
                    status: 'VIEWED'     
                }
        ]
    }
]

export default contacts