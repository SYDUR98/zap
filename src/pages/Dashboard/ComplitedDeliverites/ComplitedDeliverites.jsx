import React from 'react';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const ComplitedDeliverites = () => {
     const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { data: parcels = [] } = useQuery({
    queryKey: ["parcels", user.email, "driver-assigned"],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `parcels/rider?riderEmail=${user.email}&deliveryStatus=parcel-delivered`
      );
      return res.data;
    },
  });
  const calculatePayout = parcel =>{
    if(parcel.senderDistrict === parcel.receiverDistrict){
        return parcel.cost * 0.8
    }
    else{
        return parcel.cost * 0.6;
    }
  }
    return (
        <div>
            <h2 className="text-2xl">Complited Deliveries:{parcels.length}</h2>

            <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Cost</th>
              <th>Payout</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((parcel, index) => (
              <tr key={parcel._id}>
                <th>{index + 1}</th>
                <td>{parcel.parcelName}</td>
                <td>{parcel.cost}</td>
                <td>{calculatePayout(parcel)}</td>
                <td>
                    <button className="btn btn-primary text-black">
                        Cash Out
                    </button>
                </td>
                
              </tr>
            ))}
          </tbody>
        </table>

            
        </div>
    );
};

export default ComplitedDeliverites;