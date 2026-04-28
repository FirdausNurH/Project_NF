import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'

// Import Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'

// Import Halaman
import App from './App.jsx'
import Home from './pages/Home.jsx'           // ← Pastikan path benar
import Team from './pages/Team.jsx'           // ← Pastikan path benar
import Contact from './pages/Contact.jsx'     // ← Pastikan path benar

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "team", element: <Team /> },
      { path: "contact", element: <Contact /> },
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)