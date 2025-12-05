import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FaRegEdit } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { RiDeleteBin2Fill } from "react-icons/ri";
import Swal from "sweetalert2";
import { Link } from "react-router";

const MyParcels = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { data: parcels = [], refetch } = useQuery({
    queryKey: ["myParcels", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels?email=${user.email}`);
      return res.data;
    },
  });
  //   console.log(parcels)

  const handleParcelDelete = (id) => {
    console.log(id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/parcels/${id}`).then((res) => {
          console.log(res.data);
          if (res.data.deletedCount) {
            refetch();
            Swal.fire({
              title: "Deleted!",
              text: "Your parcels request hasbeen deleted.",
              icon: "success",
            });
          }
        });
      }
    });
  };

  const handlePayment = async (parcel) =>{
    const paymentInfo = {
      cost: parcel.cost,
      parcelId: parcel._id,
      parcelName:parcel.parcelName,
      senderEmail: parcel.senderEmail,
      trackingId: parcel.trackingId

    }
    const res = await axiosSecure.post('/create-checkout-session',paymentInfo);
    // window.location.href = res.data.url
    // console.log(res.data.url)
    window.location.assign(res.data.url)


  }

  return (
    <div>
      <h2>All of my percels :{parcels.length}</h2>
      {/* my all percel */}
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>S.L</th>
              <th>Name</th>
              <th>Cost</th>
              <th>Payment </th>
              <th>Tracking Id</th>
              <th>Delivery Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {parcels.map((p, i) => (
              <tr key={i}>
                <th>{i + 1}</th>
                <td>{p.parcelName}</td>
                <td>{p.cost}</td>
                
                <td>
                {p.paymentStatus === "paid" ? (
                  <span className="text-green-500">Paid</span>
                ) : (
                  <button onClick={()=>handlePayment(p)} className="btn btn-primary text-black btn-sm">
                    Pay
                  </button>
                )}
                </td>
                <Link to={`/parcel-track/${p.trackingId}`}><td>{p.trackingId}</td></Link>
                

                <td>{p.deliveryStatus}</td>
                <td className="space-x-2">
                  <button className="btn btn-square hover:bg-primary">
                    <FaMagnifyingGlass />
                  </button>
                  <button className="btn btn-square hover:bg-primary">
                    <FaRegEdit />
                  </button>
                  <button
                    onClick={() => handleParcelDelete(p._id)}
                    className="btn btn-square hover:bg-primary"
                  >
                    <RiDeleteBin2Fill />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyParcels;
