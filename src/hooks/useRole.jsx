import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAuth from './useAuth';
import useAxiosSecure from './useAxiosSecure';

const useRole = () => {
  const { user, loading } = useAuth(); // loading টা নিচ্ছি
  const axiosSecure = useAxiosSecure();

  const {
    data: role = 'user',
    isPending: roleLoading, // latest react-query name
  } = useQuery({
    queryKey: ['user-role', user?.email],
    enabled: !loading && !!user?.email, // এখানে Logic Fix ⭐
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/${user.email}/role`);
      return res.data?.role || 'user';
    },
  });

  return { role, roleLoading };
};

export default useRole;
