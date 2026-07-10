import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter,RouterProvider,} from "react-router-dom";

import './index.css'
import RootLayout from './layout/RootLayout';
import Friends from './pages/friends/Friends';
import Timeline from './pages/timeline/Timeline';
import ErrorPage from './pages/errorpage/ErrorPage';
import Stats from './pages/stats/Stats';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    children: [
      {
        index:true,
       element: <h2></h2>

      },
      {
        path:"/friends",
        element: <Friends></Friends>
        
      },
      {
        path: "/timeline",
        element: <Timeline></Timeline>
      },
       {
        path: "/stats",
        element: <Stats></Stats>
      },
      
   

    ],
    errorElement:<ErrorPage></ErrorPage>
  
  },
  
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
       <RouterProvider router={router} />,
  </StrictMode>,
)
