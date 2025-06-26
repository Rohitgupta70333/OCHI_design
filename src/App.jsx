import LandingPage from './components/LandingPage'
import Navbar from './components/navbar'

const App = () => {
  return (
    <div className='w-full h-screen text-white'>
      <Navbar/>
      <LandingPage/>
    </div>
  )
}

export default App