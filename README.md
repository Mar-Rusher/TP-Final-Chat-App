# Chat App (React + Vite)

Proyecto desarrollado en **React JS** usando **Vite** y **CSS nativo**. Es una aplicación de chat básica sin backend ni comunicación en tiempo real; todo funciona directamente en el navegador.

## Objetivo del Proyecto

Practicar el uso de **componentes**, **estados**, **props** y la estructura básica de una aplicación React. El proyecto también busca reforzar conceptos de diseño responsive y una experiencia de usuario simple y clara.

## Descripción

La aplicación simula un chat con dos secciones principales: una lista de contactos y una pantalla de conversación. Incluye contactos iniciales y permite agregar nuevos mediante un formulario. Cada contacto recibe un avatar generado desde una API gratuita.

## Funcionalidades

* Lista de contactos en el panel izquierdo.
* Buscador para filtrar por nombre.
* Formulario para agregar contactos.
* Avatares generados automáticamente.
* Conversación con burbujas de chat.
* Respuesta automática luego de 2 segundos.
* Disponible online para pruebas gracias al deploy en Vercel.

## Instalación

```
git clone <URL-del-repo>
cd <carpeta-del-repo>
npm install
npm run dev
```

Abrir en: `http://localhost:5173/`

## Uso

1. Seleccionar un contacto de la lista.
2. Al hacerlo, se abre la conversación a la derecha.
3. Escribir un mensaje en el formulario ubicado abajo en el panel derecho.
4. La app responde automáticamente tras 2 segundos.
5. Filtrar contactos usando el buscador.
6. Agregar nuevos contactos usando el formulario ubicado en la parte inferior del panel izquierdo.

## Mejoras Futuras

* Agregar backend para guardar conversaciones.
* Implementar WebSockets para chat en tiempo real.
* Estados de "en línea" y "escribiendo...".
* Editar o eliminar contactos.
* Enviar imágenes o emojis.
* Agregar modo claro/oscuro.
