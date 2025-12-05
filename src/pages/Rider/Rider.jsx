import React from "react";
import { useForm, useWatch } from "react-hook-form";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useLoaderData, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const Rider = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const { user } = useAuth();

  const serviceCenter = useLoaderData();
  const regionsDuplicate = serviceCenter.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];
  const riderRegion = useWatch({ control, name: "riderRegion" });

  const discrictsByRegion = (region) => {
    const regionDistricts = serviceCenter.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const handleRiderApplication = (data) => {
    console.log(data);
    axiosSecure.post("/riders", data).then((res) => {
        console.log(res.data)
      if (res.data.insertedId) {

        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Your application has been submitted. we will reach to you in 7 days ",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    });
  };

  return (
    <div>
      <h2 className="text-4xl">Be a Rider</h2>

      <form onSubmit={handleSubmit(handleRiderApplication)}>
        {/* Sender & Receiver Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Sender Details */}
          <div>
            <h3 className="font-semibold mb-2">Rider Details</h3>
            <input
              type="text"
              placeholder="Rider Name"
              defaultValue={user?.displayName}
              className="input input-bordered w-full mb-2"
              {...register("riderName", { required: true })}
            />
            <input
              type="email"
              placeholder="Rider Email"
              defaultValue={user?.email}
              className="input input-bordered w-full mb-2"
              {...register("riderEmail", { required: true })}
            />

            {/* dynamic sender region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Rider Region</legend>
              <select
                {...register("riderRegion")}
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
              <legend className="fieldset-legend">Rider District</legend>
              <select
                {...register("riderDistrict")}
                defaultValue="Pick a District"
                className="select"
              >
                <option disabled={true}>Pick a District</option>
                {discrictsByRegion(riderRegion).map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>
          </div>

          {/* Receiver Details */}
          <div>
            <h3 className="font-semibold mb-2">More Details</h3>
            <input
              type="text"
              placeholder="Driving Licence"
              className="input input-bordered w-full mb-2"
              {...register("drivingLicence", { required: true })}
            />
            <input
              type="text"
              placeholder="NID No."
              className="input input-bordered w-full mb-2"
              {...register("nidNo", { required: true })}
            />

            {/* dynamic receiver region */}
            {/* <fieldset className="fieldset">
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
            </fieldset> */}

            {/* dynamic receiver district*/}
            {/* <fieldset className="fieldset">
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
            </fieldset> */}
            <input
              type="text"
              placeholder="Rider Phone No"
              className="input input-bordered w-full mb-2"
              {...register("riderPhone", { required: true })}
            />

            <input
              type="text"
              placeholder="Which wire-house you want to work?"
              className="input input-bordered w-full mb-2"
              {...register("writeHouse", { required: true })}
            />
            <input
              type="text"
              placeholder="age"
              className="input input-bordered w-full mb-2"
              {...register("age", { required: true })}
            />
            <input
              type="text"
              placeholder="Rider Address"
              className="input input-bordered w-full mb-2"
              {...register("riderAddress", { required: true })}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-success w-full">
          Apply as a Rider
        </button>
      </form>
    </div>
  );
};

export default Rider;
