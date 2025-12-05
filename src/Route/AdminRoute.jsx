import React from 'react';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';
import Forbidden from '../Components/Logo/Forbidden/Forbidden';

const AdminRoute = ({children}) => {
    const {user, loading} = useAuth()
    const {role, roleLoading} = useRole()

    if(loading || roleLoading){
        return  <span className="loading loading-spinner loading-xl"></span>
    }
    if(role !== 'admin'){
        return <Forbidden></Forbidden>
    }
    return children
};

export default AdminRoute;