import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { FaEye, FaUserCheck } from "react-icons/fa";
import { IoPersonRemove } from "react-icons/io5";
import { RiDeleteBin5Line } from "react-icons/ri";
import Swal from "sweetalert2";

const ApproveRiders = () => {
  const axiosSecure = useAxiosSecure();

  const { refetch, data: riders = [] } = useQuery({
    queryKey: ["riders", "pending"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders?status=pending"); // 🔥 Filter added
      return res.data;
    },
  });

  const updateRiderStatus = (rider, status) => {
    const updateInfo = {
      status: status,
      email: rider.riderEmail, // 🔥 FIX: correct field name
    };

    axiosSecure.patch(`/riders/${rider._id}`, updateInfo).then((res) => {
      if (res.data.modifiedCount) {
        refetch();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `Rider status set to: ${status}.`,
          showConfirmButton: false,
          timer: 2500,
        });
      }
    });
  };

  const handleApproval = (rider) => {
    updateRiderStatus(rider, "approved");
  };

  const handleRejection = (rider) => {
    updateRiderStatus(rider, "rejected");
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-4">
        Riders Pending Approval: {riders.length}
      </h2>

      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>S.L</th>
              <th>Name</th>
              <th>Phone Number</th>
              <th>Email</th>
              <th>District</th>
              <th>Application Status</th>
              <th>Work Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {riders.map((rider, index) => (
              <tr key={rider._id}>
                <th>{index + 1}</th>
                <td>{rider.riderName}</td>
                <td>{rider.riderPhone}</td>
                <td>{rider.riderEmail}</td>
                <td>{rider.district}</td>

                <td
                  className={`${
                    rider.status === "approved"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {rider.status}
                </td>

                <td>{rider.workStatus || "N/A"}</td>

                <td className="flex gap-2">
                  <button className="btn">
                    <FaEye />
                  </button>

                  <button
                    onClick={() => handleApproval(rider)}
                    className="btn bg-green-600 text-white"
                  >
                    <FaUserCheck />
                  </button>

                  <button
                    onClick={() => handleRejection(rider)}
                    className="btn bg-red-500 text-white"
                  >
                    <IoPersonRemove />
                  </button>

                  <button className="btn bg-gray-700 text-white">
                    <RiDeleteBin5Line />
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

export default ApproveRiders;
