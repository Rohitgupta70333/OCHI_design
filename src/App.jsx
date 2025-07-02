import About from './components/About'
import CardsSection from './components/CardsSection'
import Eyes from './components/Eyes'
import Featured from './components/Featured.'
import LandingPage from './components/LandingPage'
import Marquee from './components/Marquee'
import Navbar from './components/navbar' 


const App = () => {
  return (
    <div className='w-full min-h-screen text-white bg-zinc-900'>
      <Navbar/>
      <LandingPage/>
      <Marquee/>
      <About/>
      <Eyes/>
      <Featured/>
      <CardsSection/>
    </div>
  )
}

export default App