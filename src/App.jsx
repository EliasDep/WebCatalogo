import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

import Products from './pages/Products.jsx'
import Contact from './pages/Contact.jsx'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';


function App() {

  return (

    <div className="app">

      <Navbar />

      <Products />
      <Contact />

      <Footer />

      <ToastContainer position="top-center" autoClose={3000} />

    </div>
    
  )
}

export default App
