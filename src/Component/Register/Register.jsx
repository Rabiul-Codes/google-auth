import { useContext } from "react";
import { AuthContext } from "../Context/ContextProvider";


function Register() {
  const {createUser}=useContext(AuthContext);
  // console.log(createUser)
  const handleRegister=(e)=>{
    e.preventDefault();
    const password = e.target.password.value;
    const email = e.target.email.value;
    console.log(email,password);
    createUser(email,password)
    .then(result=>{
      console.log(result.user)
    })
    .catch(error=>{
      console.error(error)
    })

  }
  return (
    <div>

      <form onSubmit={handleRegister}>
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Register now!</h1>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" 
          className="input" 
          name="email"
          placeholder="Email" />
          <label 
          className="label">Password</label>
          <input
           type="password"
           name="password"
            className="input" 
            placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
      </div>
    </div>
  </div>
      </div>
      </form>

      </div>
  )
}

export default Register