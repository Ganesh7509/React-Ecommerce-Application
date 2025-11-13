import React, { useContext, useState } from "react";
export const Authcontext=React.createContext();
export const Authcontextprovider=(({children})=>{
    const[user,setuser]=useState(null)
    function login(username){
        setuser(username)
    }
    function logout(){
        setuser(null)
    }
    return <Authcontext.Provider value={{user,login,logout}}>
       {children}
    </Authcontext.Provider>
})

export function useAuth(){
    return useContext(Authcontext)
}
