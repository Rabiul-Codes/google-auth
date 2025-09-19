import React, { useContext, useEffect,useRef } from 'react'
import { AuthContext } from '../Context/ContextProvider'

function LogIn() {
     const inputFocus = useRef()
     useEffect(()=>{
      inputFocus.current.focus()
     },[])
  const {SingIn}=useContext(AuthContext)
  const handleLogIn =(e)=>{
    e.preventDefault()
    const email=e.target.email.value;
    const password = e.target.password.value;
    SingIn(email,password)
    .then(result=>{
      console.log(result)
    })
    .catch(error=>{
      console.error(error)
    })
  }
  return (
    <div>
    <form onSubmit={handleLogIn}>
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Login now!</h1>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" 
          className="input"
          name='email'
          ref={inputFocus}
           placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" 
          className="input" 
          name='password'
          placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
      </div>
    </div>
  </div>
      </div>
    </form>
      </div>
  )
}

export default LogIn
