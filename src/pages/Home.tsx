import { useTitle } from '../lib/useTitle'
import { Hero } from '../sections/Hero'
import { Showreel } from '../sections/Showreel'
import { About } from '../sections/About'
import { Featured } from '../sections/Featured'
import { Services } from '../sections/Services'
import { WebWorks } from '../sections/WebWorks'
import { Process } from '../sections/Process'
import { Numbers } from '../sections/Numbers'
import { Contact } from '../sections/Contact'

export default function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <Showreel />
      <About />
      <Featured />
      <Services />
      <WebWorks />
      <Process />
      <Numbers />
      <Contact />
    </>
  )
}
