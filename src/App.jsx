import { useState } from 'react'
import { AppLayout } from './components/Layout/AppLayout.jsx'
import { Home } from './pages/home.jsx'
import { About } from './pages/About.jsx'
import { Country } from './pages/Country.jsx'
import { Contact } from './pages/Contact.jsx'
import './index.css'
import { createBrowserRouter, Router, RouterContextProvider, RouterProvider } from 'react-router-dom'
import { ErrorPage } from './pages/ErrorPage.jsx'
import { CountryDetails } from './components/Layout/CountryDetails.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element:<AppLayout/>,
    // errorElement:<h1>404 Not Found</h1>,//for invalid route if we input /a and this not exist then this will show an error message we also do like this 
    errorElement:<ErrorPage/>,
    children:[
      {
    path:"/",
    element:<Home/>,
  },{
    path:"/about",
    element:<About/>,
  },{
    path:"/country",
    element:<Country/>,
  },{
    path:"/country/:id",
    element:<CountryDetails/>
  },{
    path:"/contact",
    element:<Contact/>
  }
    ]
  }
]);

function App() {

  return (
  // <router.Provider router={router}/>
  <RouterProvider router={router}/>
  )
}

export default App
