
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { createContext, useEffect, useRef, useState } from "react"
import auth from "../../fireBase.int"

 export const AuthContext = createContext(null)
export default function ContextProvider({children}) {
    const [user,setUser]=useState(null)
    const [loading,setLoading]=useState(true)

    const createUser=(email,password)=>{
      setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const SingIn=(email,password)=>{
      return signInWithEmailAndPassword(auth,email,password)
    }
    const LogOut=()=>{
      return  signOut(auth)
    }
    useEffect(()=>{
      const unSubscribe= onAuthStateChanged(auth,currentUser=>{
          console.log('the current user',currentUser)
          setUser(currentUser)
      })
      return ()=>{
        unSubscribe()
      } 
    },[])

   const authInfo ={
    user,
    createUser,
    SingIn,
    LogOut}
  return (
    <AuthContext.Provider value={authInfo}>
           {children}
    </AuthContext.Provider>
  );
}
