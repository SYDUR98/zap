import { useQuery } from "@tanstack/react-query";
import React, { useRef, useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const AssignRiders = () => {
  const axiosSecure = useAxiosSecure();
  const riderModalRef = useRef();
  const [selectedParcel, setSelectedParcel] = useState(null);

  // Load Parcels with pending pickup
  const { data: parcels = [], refetch: parcelRefetch, isLoading: isLoadingParcels } = useQuery({
    queryKey: ["parcels", "pending-pickup"],
    queryFn: async () => {
      const res = await axiosSecure.get("/parcels?deliveryStatus=pending-pickup");
      return res.data;
    },
  });

  // Load Riders for selected parcel's district
  const { data: riders = [], isFetching: isFetchingRiders } = useQuery({
    queryKey: ["riders", selectedParcel?.senderDistrict],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/riders?status=approved&riderDistrict=${selectedParcel.senderDistrict}`
      );
      return res.data;
    },
    enabled: !!selectedParcel,
  });

  const openAssignRiderModal = (parcel) => {
    setSelectedParcel(parcel);
    riderModalRef.current.showModal();
  };

  const handleAssignRider = async (rider) => {
    const riderAssignInfo = {
      riderId: rider._id,
      riderEmail: rider.riderEmail,
      riderName: rider.riderName,
      trackingId : selectedParcel.trackingId
    };

    try {
      const res = await axiosSecure.patch(`/parcels/${selectedParcel._id}`, riderAssignInfo);
      if (res.data.parcelUpdated.modifiedCount) {
        riderModalRef.current.close();
        parcelRefetch();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `Rider has been assigned`,
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Failed to assign rider",
        text: err.message,
      });
    }
  };

  if (isLoadingParcels) {
    return (
      <div className="flex justify-center items-center py-8">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="ml-2">Loading Parcels...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-semibold">Assign Riders: {parcels.length}</h2>

      {/* Parcels Table */}
      <div className="overflow-x-auto my-6">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Cost</th>
              <th>Create At</th>
              <th>Pickup District</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((parcel, index) => (
              <tr key={parcel._id}>
                <th>{index + 1}</th>
                <td>{parcel.parcelName}</td>
                <td>{parcel.cost}</td>
                <td>{new Date(parcel.createAt).toLocaleString()}</td>
                <td>{parcel.senderDistrict}</td>
                <td>
                  <button
                    onClick={() => openAssignRiderModal(parcel)}
                    className="btn btn-primary btn-sm text-black"
                  >
                    Find Riders
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <dialog ref={riderModalRef} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-xl mb-3">
            Assign Rider for: {selectedParcel?.parcelName}
          </h3>

          {isFetchingRiders && (
            <div className="flex justify-center items-center py-4">
              <span className="loading loading-spinner loading-md"></span>
              <p className="ml-2">Finding riders...</p>
            </div>
          )}

          {!isFetchingRiders && riders.length === 0 && (
            <p className="text-red-600 font-medium">
              No approved riders available in <strong>{selectedParcel?.senderDistrict}</strong>.
            </p>
          )}

          {!isFetchingRiders && riders.length > 0 && (
            <>
              <p className="font-semibold mb-3">Riders Found: {riders.length}</p>
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {riders.map((rider) => (
                  <li
                    key={rider._id}
                    className="p-3 border rounded-lg bg-gray-100 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold">{rider.riderName}</p>
                      <p className="text-sm text-gray-600">Email: {rider.riderEmail}</p>
                    </div>
                    <button
                      onClick={() => handleAssignRider(rider)}
                      className="btn btn-success btn-xs text-white"
                    >
                      Assign
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="modal-action">
            <form method="dialog">
              <button className="btn btn-error">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default AssignRiders;
