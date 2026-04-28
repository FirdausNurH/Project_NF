import { Outlet } from 'react-router-dom'
import Navigation from './components/Navbar'

function App() {
  return (
    <>
      <Navigation />
      <main>
        <Outlet />   {/* Semua halaman anak akan muncul di sini */}
      </main>
    </>
  )
}

export default App