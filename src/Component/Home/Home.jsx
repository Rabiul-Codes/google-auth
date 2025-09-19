import React, { useContext } from 'react'
import { AuthContext } from '../Context/ContextProvider'

function Home() {
  const {user,LogOut}= useContext(AuthContext)
  const handleLogOut=()=>{
    LogOut()
    .then(()=>{
      console.log('logOut successfully')
    })
    .catch(error=>{
      console.error(error)
    })
  }
  console.log(user)
  return (
    <div>
     {
      user && <h1>{user.email} <button onClick={handleLogOut} className='btn btn-active'>LogOut</button></h1>
     }
    </div>
  )
}

export default Home