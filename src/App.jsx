import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ChatScreen from './Screens/ChatScreen/ChatScreen'





const App = () => {
  return (
    <Routes>
      <Route path='/' element={<ChatScreen/>}/>
      <Route path='/chat' element={<ChatScreen/>}/>
      <Route path='/chat/:chat_id' element={<ChatScreen/>}/>
    </Routes>
  )
}

export default App