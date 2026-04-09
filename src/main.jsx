import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { router } from './routes/Router.jsx'
import { RouterProvider } from 'react-router'
 import { ToastContainer } from 'react-toastify';
import BookContextProvider from './Components/context/BookContextProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BookContextProvider>
    <RouterProvider router={router} />
    <ToastContainer />
    </BookContextProvider>
  </StrictMode>
)
