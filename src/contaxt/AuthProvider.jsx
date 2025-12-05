import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContaxt';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';


const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null)
    const [loading,setLoading] = useState(true)
    

    const reginsterUser = (email,password) =>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }

    const signInUser = (email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }

    const GoogleProvider = new GoogleAuthProvider();
    const signInGoogle = ()=>{
        setLoading(true)
        return signInWithPopup(auth,GoogleProvider)
    }

    //update profile 
    const updateUserProfile = (profile) =>{
        return updateProfile(auth.currentUser, profile)
    }

    // singout 

    const logOut = () =>{
        return signOut(auth)
    }

    // onserver user state 
    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
            setLoading(false)
            console.log(currentUser)
        })
        return () =>{
            unSubscribe();
        }
    },[])

    const authInfo = {
        user,
        setUser,
        loading,
        setLoading,
        reginsterUser,
        signInUser,
        signInGoogle,
        logOut,
        updateUserProfile
    }
    
    return (
        <div>
            <AuthContext value={authInfo}>
                {children}
            </AuthContext>
        </div>
    );
};

export default AuthProvider;