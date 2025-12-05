import React from 'react';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';

const RidersRoute = ({children}) => {
   const { loading, user} = useAuth()
    const {role, roleLoading} = useRole()

    if(loading || !user || roleLoading){
        return  <span className="loading loading-spinner loading-xl"></span>
    }
    if(role !== 'rider'){
        return <Forbidden></Forbidden>
    }
    return children
};

export default RidersRoute;