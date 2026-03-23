
import { NavBar } from './components/ui/navbar/NavBar'

import GroupSelfie from './assets/Group-Selfie-3D.png'
import { Hero } from './components/ui/hero/Hero'
function App() {
  

  return (
    <>
      <div className='h-full'>
        <div className='fixed inset-x-0 bottom-0 2xl:top-20  -z-40'>
          <img src={GroupSelfie} className='w-full  md:h-auto object-cover'/>
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/20 to-transparent md:hidden"></div>
        </div>
        <div className=' max-w-7xl mx auto p-6 md:p-6'>
          <NavBar/>
          <Hero/>
        </div>
      </div>
    </>
  )
}

export default App
