import React from 'react'
import { useAuth } from './context/Authcontext'
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({children}) => {
    const{user}=useAuth();
  return user?children:<Navigate to={'/login'}></Navigate>
}

export default PrivateRoute