import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Sign from "./pages/Sign";
import Login  from "./pages/Login";


const myRouter = createBrowserRouter([
    { 
         path: "/",
        element: <Layout />,
        children: [
            {
                path:"",
                element:<Home/>
            },

             {
                path:"about",
                element:<About/>
            },
              {
                path:"contact",
                element:<Contact/>
               },

                {
                path:"sign",
                element:<Sign/>
               },

               {
                path:"login",
                element:<Login/>
               },


        ]
    }
])

export default myRouter