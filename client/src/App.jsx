import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import AllRooms from './pages/AllRooms'
import RoomDetails from './pages/RoomDetails'
import MyBookings from './pages/MyBookings'
import MySubscriptions from './pages/MySubscriptions'
import Loader from './components/Loader'
// Extra Pages
import Careers from './pages/Careers'
import Press from './pages/Press'
import Blog from './pages/Blog'
import Help from './pages/Help'
import Safety from './pages/Safety'
import Cancellation from './pages/Cancellation'
import Contact from './pages/Contact'
import SearchExplore from './pages/SearchExplore'

// Owner Pages
import Layout from './pages/hotelOwner/Layout'
import Dashboard from './pages/hotelOwner/Dashboard'
import AddRoom from './pages/hotelOwner/AddRoom'
import ListRoom from './pages/hotelOwner/ListRoom'

// Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HotelReg from './components/HotelReg'
import ScrollToTop from './components/ScrollToTop'

// Context
import { useAppContext } from './context/useAppContext'

// Toast
import { Toaster } from 'react-hot-toast'

const App = () => {
  const location = useLocation()
  const isOwnerPath = location.pathname.startsWith("/owner")
  const { showHotelReg } = useAppContext()

  return (
    <div className='font-inter'>

      <Toaster />
      <ScrollToTop />

      {/* Navbar hide on owner pages */}
      {!isOwnerPath && <Navbar />}

      {/* Hotel Register Modal */}
      {showHotelReg && <HotelReg />}

      <div className='min-h-[70vh]'>

        <Routes>

          {/* Public */}
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/experience' element={<Experience />} />
          <Route path='/explore' element={<SearchExplore />} />

          <Route path='/rooms' element={<AllRooms />} />
          <Route path='/rooms/:id' element={<RoomDetails />} />

          <Route path='/my-bookings' element={<MyBookings />} />
          <Route path='/my-subscriptions' element={<MySubscriptions />} />

          {/* Footer pages */}
          <Route path='/careers' element={<Careers />} />
          <Route path='/press' element={<Press />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/help' element={<Help />} />
          <Route path='/safety' element={<Safety />} />
          <Route path='/cancellation' element={<Cancellation />} />
          <Route path='/contact' element={<Contact />} />

          {/* Loader */}
          <Route path='/loader/:nextUrl' element={<Loader />} />

          {/* Owner Nested Routes */}
          <Route path='/owner' element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path='add-room' element={<AddRoom />} />
            <Route path='list-room' element={<ListRoom />} />
          </Route>

        </Routes>

      </div>

      {/* Footer hide on owner pages */}
      {!isOwnerPath && <Footer />}

    </div>
  )
}

export default App