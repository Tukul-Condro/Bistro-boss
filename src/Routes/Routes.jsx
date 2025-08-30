import {
    createBrowserRouter,
  } from "react-router-dom";
import Main from "../LayOut/Main";
import Home from "../Pages/Home/Home/Home";
import Menu from "../Pages/Menu/Menu";
import Order from "../Pages/OrderPage/Order";
import Login from "../Pages/LoginPage/Login";
import SignUp from "../Pages/SignUpPage/SignUp";
import Secret from "../Pages/Shared/Secret/Secret";
import PrivateRoute from "./PrivateRoute";
import Dashbord from "../LayOut/Dashbord";
import Cart from "../Pages/Dashbord/Cart";
import AllUsers from "../Pages/Dashbord/AllUsers";
import AddItems from "../Pages/Dashbord/Admin/AddItems";
import AdminRoute from '../Routes/AdminRoute'
import ManageItems from "../Pages/Dashbord/Admin/ManageItems";
import UpdateItem from "../Pages/Dashbord/Admin/UpdateItem";
import Payment from "../Pages/Dashbord/Payment";
import PaymentHistory from "../Pages/Dashbord/PaymentHistory";
import UserHome from "../Pages/Dashbord/UserHome";
import AdminHome from "../Pages/Dashbord/Admin/AdminHome";


export const router = createBrowserRouter([
    {
      path: "/",
      element: <Main></Main>,
      errorElement:<h>Rout not found</h>,
      children:[
        {
            path:'/',
            element:<Home></Home>
        },
        {
          path:'/menu',
          element:<Menu></Menu>
        },
        {
          path: '/order/:category',
          element:<Order></Order>
        },
        {
          path:'/login',
          element:<Login></Login>
        },
        {
          path:'/signup',
          element:<SignUp></SignUp>
        },
        {
          path:'/secret',
          element:<PrivateRoute><Secret></Secret></PrivateRoute>
        }
      ]
    },
    {
      path:'dashbord',
      element:<PrivateRoute><Dashbord></Dashbord></PrivateRoute>,
      children:[
        // users panel
        {
          path:'UserHome',
          element:<UserHome></UserHome>
        },
        {
          path:'cart',
         element:<Cart></Cart> ,
        },
        {
          path: 'payment',
          element:<Payment></Payment>
        },
        {
          path: 'paymentHistory',
          element:<PaymentHistory></PaymentHistory>
        },
        // admin panel
        {
          path:'AdminHome',
          element:<AdminRoute><AdminHome></AdminHome></AdminRoute>
        },
        {
          path:'addItems',
          element:<AdminRoute><AddItems></AddItems></AdminRoute>
        },
        {
          path:'manageItems',
          element:<AdminRoute><ManageItems></ManageItems></AdminRoute>
        },
        {
          path:'updateItem/:id',
          element:<AdminRoute><UpdateItem></UpdateItem></AdminRoute>,
          loader:({params}) => fetch(`https://bistro-boss-server-two-cyan.vercel.app/menu/${params.id}`)
        },
        {
          path:'users',
          element:<AllUsers></AllUsers>
        }
      ]
    }
]);