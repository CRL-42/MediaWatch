import { useState } from 'react'
import { UserProvidder } from './context/UserContext'
import HeadingAppBar from './models/components/HeadingAppBar'
import AppRoutes from './routes/AppRoutes'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UserProvidder>
        {/* <HeadingAppBar /> */}
        <AppRoutes />
      </UserProvidder>
    </>
  )
}

export default App
