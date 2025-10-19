import React from 'react'
import First from './components/First'
import Second from './components/Second'
import Third from './components/Third'
import Four from './components/Four'

function App() {
  return (
  <>
  <section id='first'>
    <First/>
  </section>
    <section id='second'>
    <Second/>
    <section id='third'>
    <Four/>
  </section>
  </section>
    <section id='third'>
    <Third/>
  </section>

  </>
  )
}

export default App