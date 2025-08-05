import MainLayout from "../layouts/mainLayout/MainLayout"
import { createBrowserRouter , RouterProvider } from "react-router-dom"
import Home from "../pages/Home"
import Categories from "../pages/Categories"
import Products from "../pages/Products"
import AboutUs from "../pages/AboutUs"
import Login from "../pages/auth/Login"
import Register from "../pages/auth/Register"
import ErrorPage404 from "../pages/error/404Page"
const router = createBrowserRouter([{
  path:"/",
  element:<MainLayout/>,
  errorElement:<ErrorPage404/>,
  children:[
    {
      index:true,
      element:<Home/>
    },
    {
      path:"categories",
      element:<Categories/>
    },
    {
      path:"categories/products/:prefix",
      element:<Products/>,
      loader:({params})=>{
        if(typeof params.prefix !== "string" || !/^[a-z]+$/i.test(params.prefix)){
          throw new Response("Bad Request" , {
            statusText:"category not found",
            status:404,
          })
        }
        return true;
      }
    },
    {
      path:"about-us",
      element:<AboutUs/>
    },
    {
        path:'login',
        element:<Login/>
    },
    {
        path:"register",
        element:<Register/>
    }
  ]
}])

export const Routes = () => {
  return (
    <RouterProvider router={router}/>
  )
}
