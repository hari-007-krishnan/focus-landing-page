import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './assets/Components.css'
import App from './App.jsx'
import Login from './login.jsx'
import { createBrowserRouter, RouterProvider} from 'react-router-dom';
import Errorpage from './Errorpage.jsx'
import Signup from './Signup.jsx'

const router =  createBrowserRouter([
  {
    path:"/",
    element:<App />,
    errorElement:<Errorpage/>
  },
  {
    path:"/login",
    element:<Login/>,
    errorElement:<Errorpage/>
  },
  {
    path:"/signup",
    element:<Signup/>,
  }
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
