import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const SendParcel = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();

  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate() 
  const { user } = useAuth();

  const serviceCenter = useLoaderData();
  const regionsDuplicate = serviceCenter.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const receiverRegion = useWatch({ control, name: "receiverRegion" });

  const discrictsByRegion = (region) => {
    const regionDistricts = serviceCenter.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };
  // console.log(regions)

  const handleSendParcel = (data) => {
    console.log(data);
    const isDocument = data.parcelType === "Document";
    const parcelWeight = parseFloat(data.parcelWeight);

    const isSameDistrict = data.senderRegion === data.receiverRegion;
    // console.log(sameDistrict)

    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;

        cost = minCharge + extraCharge;
      }
    }
    console.log("cost", cost);
    data.cost = cost;
    Swal.fire({
      title: "Are you Agree with the cost?",
      text: `You will be charged ${cost} Taka!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Conform and Paid now!",
    }).then((result) => {
      if (result.isConfirmed) {
        // save the parcel info database
        axiosSecure.post("/parcels", data).then((res) => {
          console.log("After saving parcels", res.data);
          if (res.data.insertedId) {
            navigate('/dashboard/my-parcels')
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Parcel has created. Please Pay",
              showConfirmButton: false,
              timer: 2500,
            });
          }
        });

        // Swal.fire({
        //   title: "Deleted!",
        //   text: "Your file has been deleted.",
        //   icon: "success",
        // });
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-4">Send A Parcel</h2>
      <p className="mb-6 text-gray-600">Enter your parcel details</p>

      <form onSubmit={handleSubmit(handleSendParcel)}>
        {/* Parcel Type */}
        <div className="mb-6 flex items-center gap-6">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              {...register("parcelType")}
              value="Document"
              className="radio"
            />
            Document
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              {...register("parcelType")}
              value="Not-Document"
              className="radio"
            />
            Not-Document
          </label>
        </div>

        {/* Parcel Name & Weight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <input
              type="text"
              placeholder="Parcel Name"
              className="input input-bordered w-full"
              {...register("parcelName", { required: true })}
            />
            {errors.parcelName && (
              <span className="text-red-500">Parcel Name is required</span>
            )}
          </div>
          <div>
            <input
              type="number"
              placeholder="Parcel Weight (KG)"
              className="input input-bordered w-full"
              {...register("parcelWeight", { required: true })}
            />
            {errors.parcelWeight && (
              <span className="text-red-500">Parcel Weight is required</span>
            )}
          </div>
        </div>

        {/* Sender & Receiver Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Sender Details */}
          <div>
            <h3 className="font-semibold mb-2">Sender Details</h3>
            <input
              type="text"
              placeholder="Sender Name"
              defaultValue={user?.displayName}
              className="input input-bordered w-full mb-2"
              {...register("senderName", { required: true })}
            />
            <input
              type="email"
              placeholder="Sender Email"
              defaultValue={user?.email}
              className="input input-bordered w-full mb-2"
              {...register("senderEmail", { required: true })}
            />

            {/* dynamic sender region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender Region</legend>
              <select
                {...register("senderRegion")}
                defaultValue="Pick a Region"
                className="select"
              >
                <option disabled={true}>Pick a Region</option>
                {regions.map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* dynamic sender district */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender District</legend>
              <select
                {...register("senderDistrict")}
                defaultValue="Pick a District"
                className="select"
              >
                <option disabled={true}>Pick a District</option>
                {discrictsByRegion(senderRegion).map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>

            <input
              type="text"
              placeholder="Address"
              className="input input-bordered w-full mb-2"
              {...register("senderAddress", { required: true })}
            />
            <input
              type="text"
              placeholder="Sender Phone No"
              className="input input-bordered w-full mb-2"
              {...register("senderPhone", { required: true })}
            />

            <input
              type="text"
              placeholder="Pickup Instruction"
              className="input input-bordered w-full"
              {...register("pickupInstruction")}
            />
          </div>

          {/* Receiver Details */}
          <div>
            <h3 className="font-semibold mb-2">Receiver Details</h3>
            <input
              type="text"
              placeholder="Receiver Name"
              className="input input-bordered w-full mb-2"
              {...register("receiverName", { required: true })}
            />
            <input
              type="email"
              placeholder="Receiver Email"
              className="input input-bordered w-full mb-2"
              {...register("receiverEmail", { required: true })}
            />

            {/* dynamic receiver region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver Region</legend>
              <select
                {...register("receiverRegion")}
                defaultValue="Pick a Region"
                className="select"
              >
                <option disabled={true}>Pick a Region</option>
                {regions.map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* dynamic receiver district*/}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver District</legend>
              <select
                {...register("receiverDistrict")}
                defaultValue="Pick a District"
                className="select"
              >
                <option disabled={true}>Pick a District</option>
                {discrictsByRegion(receiverRegion).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </fieldset>

            <input
              type="text"
              placeholder="Address"
              className="input input-bordered w-full mb-2"
              {...register("receiverAddress", { required: true })}
            />
            <input
              type="text"
              placeholder="Receiver Contact No"
              className="input input-bordered w-full mb-2"
              {...register("receiverPhone", { required: true })}
            />

            <input
              type="text"
              placeholder="Delivery Instruction"
              className="input input-bordered w-full"
              {...register("deliveryInstruction")}
            />
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-4">
          * Pickup Time 4pm-7pm Approx
        </p>

        <button type="submit" className="btn btn-success w-full">
          Proceed to Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default SendParcel;
