import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";

const Login = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const {signInUser} = useAuth()
    const {
        register,
        handleSubmit,
        formState:{errors}} = useForm()

    const submitLogin = (data)=>{
        console.log(data)
        signInUser(data.email,data.password)
        .then(result=>{
            console.log(result.user)
            navigate(location.state || '/')
        })
        .catch(error=>{
            console.log(error)
        })

    }
  return (
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h3 className="text-3xl text-center">Welcome Back</h3>
        <p className="text-center">Login with ZapShift</p>
       <form onSubmit={handleSubmit(submitLogin)}>
         <fieldset className="fieldset">
            {/* email  */}
          <label className="label">Email</label>
          <input type="email" {...register('email',{required:true})} className="input" placeholder="Email" />
          {
            errors.email?.type === 'required' && <p className="text-red-600">Email is required</p>
          }
            {/* password  */}
          <label className="label">Password</label>
          <input type="password" {...register('password',{required:true,pattern:/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/})} className="input" placeholder="Password" />
          {
            errors.password?.type === 'pattern' && <p className="text-red-600">Invalid password</p>
          }
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
       </form>
        <p className="text-center">Don’t have any account?  <Link className="text-blue-400 underline" 
        state = {location.state}
        to={'/register'}
        >Register</Link></p>
      </div>
      <SocialLogin></SocialLogin>
    </div>
  );
};

export default Login;
