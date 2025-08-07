import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './root/MainLayout.jsx';
import Home from './Pages/Home.jsx';
import AddCoffe from './Pages/AddCoffe.jsx';
import Coffedetails from './Pages/coffedetails.jsx';
import Login from './Pages/Login.jsx';
import Register from './Pages/Register.jsx';
import Authprovider from './provider/Authprovider.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {path:"/",element:<Home></Home>},
      {path:'/add-coffe',element:<AddCoffe></AddCoffe>},
      {path:'/details/:id',element:<Coffedetails></Coffedetails>,loader:({params})=>fetch(`http://localhost:3000/coffe/${params.id}`)},
      {path:'/login',
        element:<Login></Login>
      },
      {
        path:'/register',
        element:<Register></Register>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Authprovider>   
    <RouterProvider router={router} />
    </Authprovider>
  </StrictMode>,
)
