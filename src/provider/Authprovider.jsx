import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase.init';


export const Authcontext=createContext()

const Authprovider = ({children}) => {
    const [user,setusers]=useState(null)

    useEffect(()=>{
        const stordata=onAuthStateChanged(auth,currentuser=>{
            console.log(currentuser);
            setusers(currentuser)
            
        })

        return()=>stordata()
    },[])

    const logout=()=>{
        return signOut(auth)
    }
    const authinfo={
        user,logout
    }

    return (
     <Authcontext.Provider value={authinfo}>
        {children}
     </Authcontext.Provider>
    );
};

export default Authprovider;
