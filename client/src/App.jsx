import { useState } from 'react'
import { UserProvidder } from './context/UserContext'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UserProvidder>
        <AppRoutes />
      </UserProvidder>
    </>
  )
}

export default App
