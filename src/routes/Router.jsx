import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout/Layout";
import About from "../pages/About";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Services from "../pages/Services";
import Contact from "../pages/Contact";
import Register from "../pages/Register";
import DashBoard from "../components/DashBoard";
import StudentHomePage from "../studentpages/StudentHomePage";
import StudentCoursePage from "../studentpages/StudentCoursePage";
import StudentAssignmentPage from "../studentpages/StudentAssignmentPage";
import StudentSettingsPage from "../studentpages/StudentSettingsPage";
import Profilepage from "../studentpages/Profilepage";
import EditProfile from "../studentpages/EditProfile";



export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "services",
        element: <Services />,
      },
      {
        path: "contacts",
        element: <Contact />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path:"/dashboard",
        element:<DashBoard/>,
        children:[
            {
                index:true,
                element:<StudentHomePage/>,
            },
            {
                path:"/dashboard/courses",
                element:<StudentCoursePage/>,
            },
            {
                path:"/dashboard/assignments",
                element:<StudentAssignmentPage/>,
            },
            {
                path:"/dashboard/settings",
                element:<StudentSettingsPage/>
            },
            {
              path:"/dashboard/profile",
              element:<Profilepage/>
            },
            {
              path:"/dashboard/editprofile",
              element:<EditProfile/>
            }
           
        ]
      }
    ],
  },
]);
