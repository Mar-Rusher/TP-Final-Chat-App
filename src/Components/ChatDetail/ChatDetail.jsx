import React from 'react'
import { useParams } from 'react-router'

const ChatDetail = ({chatDetail}) => {
    
  return (
    <div>
        <h2>{chatDetail.name}</h2>
    </div>
  )
}

export default ChatDetail