import { useState } from 'react'
import './App.css'
import img1 from "./imgs/img-1.jpg"
import img2 from "./imgs/img-2.jpg"
import img3 from "./imgs/img-3.jpg"
import img4 from "./imgs/img-4.jpg"
import img5 from "./imgs/img-5.jpg"
import img6 from "./imgs/img-6.jpg"
import img7 from "./imgs/img-7.jpg"
import img8 from "./imgs/img-8.jpg"
import img9 from "./imgs/img-9.jpg"
import img10 from "./imgs/img-10.jpg"
import img11 from "./imgs/img-11.jpg"
import img12 from "./imgs/img-12.jpg"
import img13 from "./imgs/img-13.jpg"
import img14 from "./imgs/img-14.jpg"
import img15 from "./imgs/img-15.jpg"
import img16 from "./imgs/img-16.jpg"
import img17 from "./imgs/img-17.jpg"
import img18 from "./imgs/img-18.jpg"
import img19 from "./imgs/img-19.jpg"
import img20 from "./imgs/img-20.jpg"

function App() {

  return (
    <div
      className='grid-container'
    >
      <img src={img1}/>

      <img src={img2}/>

      <img src={img3}/>

      <img 
        className='tall'
        src={img4}
      />

      <img 
        className="wide"
        src={img5}
      />

      <img src={img6}/>

      <img src={img7}/>

      <img src={img8}/>

      <img src={img9}/>

      <img 
        className='wide'
        src={img10}
      />

      <img src={img11}/>

      <img src={img12}/>

      <img src={img13}/>

      <img 
        className='tall'
        src={img14}
      />

      <img 
        src={img15}
        className='tall wide'
      />

      <img src={img16}/>

      <img 
        src={img17}
        className='wide'
      />

      <img src={img18}/>

      <img src={img19}/>

      <img src={img20}/>
    </div>
  )
}

export default App
