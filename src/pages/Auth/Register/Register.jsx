import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import axios from "axios";
import useAxiosSecure from "../../../hooks/useAxiosSecure";


const Register = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const axiosSecure = useAxiosSecure()
    console.log('in the register page',location)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { reginsterUser,updateUserProfile } = useAuth();

  const handleRegistration = (data) => {
    console.log("after register", data.photo[0]);
    const profileImg = data.photo[0]
    reginsterUser(data.email, data.password)
      .then(() => {
        // console.log(result.user);

        //store the image and get the photo url
        const formData = new FormData()
        formData.append('image',profileImg)
        const image_API_URL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`

        axios.post(image_API_URL,formData)
        .then(res=>{
            // console.log('after image upload',res.data.data.display_url)
            const photoURL = res.data.data.display_url;
            console.log(photoURL)


            // create user in the database 
            const userInfo = {
              email: data.email,
              displayName: data.name,
               photoURL:photoURL
            }
            axiosSecure.post('/users',userInfo)
            .then(res=>{
              if(res.data.insertedId){
                console.log('user created in the database')
              }
            })

             // update user profile
             const userProfile = {
                displayName:data.name,
                photoURL:photoURL
             }
             updateUserProfile(userProfile)
             .then(()=>{
                console.log('user Profile updated')
                navigate(location?.state|| '/') 

             })
             .catch(error=>{
                console.log(error)
             })

             


        })

       
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h3 className="text-3xl text-center">Create an Account</h3>
        <p className="text-center">Register with ZapShift</p>
        <form onSubmit={handleSubmit(handleRegistration)}>
          <fieldset className="fieldset">

            {/* file image field  */}
            <label className="label ">Photo</label>
            <input
              type="file"
              {...register("photo", { required: true })}
              className="file-input"
              placeholder="photo"
            />
            {errors.photo?.type === "required" && (
              <p className="text-red-500">Photo is required</p>
            )}

            {/* name field  */}
            <label className="label ">Name</label>
            <input
              type="text"
              {...register("name", { required: true })}
              className="input"
              placeholder="name"
            />
            {errors.name?.type === "required" && (
              <p className="text-red-500">Name is required</p>
            )}

            {/* email field  */}
            <label className="label ">Email</label>
            <input
              type="email"
              {...register("email", { required: true })}
              className="input "
              placeholder="Email"
            />
            {errors.email?.type === "required" && (
              <p className="text-red-500">Email is required</p>
            )}

            {/* password */}
            <label className="label">Password</label>
            <input
              type="password"
              {...register("password", {
                required: true,
                minLength: 6,
                pattern: /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/,
              })}
              className="input "
              placeholder="Password"
            />
            {errors.password?.type === "required" && (
              <p className="text-red-500">Password is required</p>
            )}
            {errors.password?.type === "minLength" && (
              <p className="text-red-500">
                password must be 6 characters or longer
              </p>
            )}
            {errors.password?.type === "pattern" && (
              <p className="text-red-500">
                password must be 6 characters or longer and uppercase and
                lowercase
              </p>
            )}
            <button className="btn btn-neutral mt-4 ">Register</button>
          </fieldset>
        </form>
          <p className="text-center">Already have an account? <Link className="text-blue-400 underline" 
          state = {location.state}
          to={'/login'}
          >Login</Link></p>
      </div>
      <SocialLogin></SocialLogin>
    </div>
  );
};

export default Register;
