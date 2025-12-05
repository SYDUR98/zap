import React from "react";
import { Link, NavLink, useLocation } from "react-router";
import Logo from "../../../Components/Logo/Logo";
import useAuth from "../../../hooks/useAuth";

const Navbar = () => {
  const location = useLocation();
  console.log('in navbar page location',location)
  const {
    user,
    logOut} = useAuth()

    const handleLogOut = () =>{
      logOut()
      .then(()=>{
        console.log('Successfully LogOut')
      })
      .catch(error=>{
        console.log(error)
      })
    }
  const links = (
    <>
      <li>
        <NavLink to={'/'}>Home</NavLink>
      </li>
      <li>
        <NavLink to={'servics'} >Servics</NavLink>
      </li>
      <li>
        <NavLink to={'coverage'}>Coverage</NavLink>
      </li>
      
      <li>
        <NavLink to={'rider'}>Be a Rider</NavLink>
      </li>
      {
        user && <>
        <li>
        <NavLink to={'send-parcel'}>Send Parcel</NavLink>
      </li>
        <li>
        <NavLink to={'dashboard/my-parcels'}>My Parcels</NavLink>
        </li>

        </>
      }
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm text-secondary">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">
          <Logo></Logo>
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end space-x-1">
        {
          user ? <button onClick={handleLogOut} className="btn">Log Out</button>
          : <Link to={'/login'}  className="btn">Sign In</Link>
        }
        <Link to={'/rider'} className="btn btn-primary text-black">Be a Rider</Link>
      </div>
    </div>
  );
};

export default Navbar;
