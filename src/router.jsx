import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Sing from "./pages/Sing";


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
                path:"sing",
                element:<Sing/>
               },


        ]
    }
])

export default myRouter