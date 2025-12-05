import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import Coverage from "../pages/Coverage/Coverage/Coverage";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../pages/Auth/Login/Login";
import Register from "../pages/Auth/Register/Register";
import PrivateRoute from "./PrivateRoute";
import Rider from "../pages/Rider/Rider";
import SendPercel from "../pages/sendPercel/SendParcel";
import DashboardLayout from "../Layouts/DashboardLayout";
import MyParcels from "../pages/Dashboard/MyParcels/MyParcels";
import Payment from "../pages/Dashboard/Payment/Payment";
import { Component } from "react";
import PaymentSuccess from "../pages/Dashboard/Payment/PaymentSuccess";
import PaymentCancelled from "../pages/Dashboard/Payment/PaymentCancelled";
import PaymentHistory from "../pages/Dashboard/PaymentHistory/PaymentHistory";
import ApproveRiders from "../pages/Dashboard/ApproveRiders";
import UsersManagement from "../pages/Dashboard/UsersManagement/UsersManagement";
import AdminRoute from "./AdminRoute";
import AssignRiders from "../pages/Dashboard/AssignRiders/AssignRiders";
import AssignDeliveries from "../pages/Dashboard/AssignDeliveries/AssignDeliveries";
import RidersRoute from "./RidersRoute";
import ComplitedDeliverites from "../pages/Dashboard/ComplitedDeliverites/ComplitedDeliverites";
import ParcelTrack from "../pages/ParcelTrack/ParcelTrack";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    children:[
        {
            index:true,
            Component:Home
        },
        {
          path:'rider',
           loader:()=> fetch('serviceCenters.json').then(res=>res.json()),
          element:<PrivateRoute>
            <Rider></Rider>
          </PrivateRoute>
        },
        {
          path:'send-parcel',
          loader:()=> fetch('serviceCenters.json').then(res=>res.json()),
          element:<PrivateRoute>
            <SendPercel></SendPercel>
          </PrivateRoute>
        },
        {
          path:'coverage',
          Component:Coverage,
          loader:()=> fetch('serviceCenters.json').then(res=>res.json())
        },
        {
          path: 'parcel-track/:trackingId',
          Component: ParcelTrack

        }
    ]
  },
  {
    path:'/',
    Component:AuthLayout,
    children:[
      {
        path: 'login',
        Component:Login
      },
      {
        path:'register',
        Component:Register
      }
    ]
  },
  {
    path:'dashboard',
    element:<PrivateRoute>
        <DashboardLayout></DashboardLayout>
    </PrivateRoute>,
    children:[
      {
        path:'my-parcels',
        Component:MyParcels
      },
      {
        path: 'payment/:parcelsId',
        Component: Payment

      },
      {
        path:'payment-history',
        Component: PaymentHistory
      },
     {
      path:'payment-success',
      Component:PaymentSuccess
     },
     {
      path:'payment-cancelled',
      Component:PaymentCancelled
     },

     // rider related rouites

     {
      path:'assigned-deliveries',
      element:<RidersRoute>
          <AssignDeliveries></AssignDeliveries>
      </RidersRoute>
     },
     {
      path:'complited-deliveries',
      element:<RidersRoute>
          <ComplitedDeliverites></ComplitedDeliverites>
      </RidersRoute>
     },



     // admin related rotes
     {
      path:'approve-riders',
      element:<AdminRoute>
          <ApproveRiders></ApproveRiders>
      </AdminRoute>
     },
     {
      path:'assing-riders',
      element:<AdminRoute>
          <AssignRiders></AssignRiders>
      </AdminRoute>
     },
     {
      path:'users-management', 
      element:<AdminRoute>
          <UsersManagement></UsersManagement>
      </AdminRoute>
     },
    ]

  }
]);