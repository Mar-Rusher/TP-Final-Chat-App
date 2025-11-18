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
        name: 'John',
        profile_picture: 'https://api.dicebear.com/9.x/lorelei/svg?seed=John',
        last_connection: 'hoy 14:50',
        is_connected: false,
        messages: [
                {
                    id: 1,
                    content: 'Hola, que tal',
                    author_id: 1,
                    author_name: "pepe",
                    created_at: 'hoy',
                    status: 'VIEWED'     
                }
        ]
    },
    {
        id: 2,
        user_id: 2,
        name: 'Jane',
        profile_picture: 'https://api.dicebear.com/9.x/lorelei/svg?seed=Jane',
        last_connection: 'hoy 18:10',
        is_connected: false,
        messages: [
                {
                    id: 2,
                    content: 'Todo bien',
                    author_id: 2,
                    author_name: "pepe",
                    created_at: 'hoy',
                    status: 'VIEWED'     
                }
        ]
    }
]

export default contacts