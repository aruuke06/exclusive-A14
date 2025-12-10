import React from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Banner from '../components/Banner/Banner'
import Card from '../components/Card/Card'

function Home() {

  function open () {
    alert("HELLO")
  }
  return (
    <div>
 <Banner/>
 <div className='item'> </div>
 <Card title="Pamada" price={680} cliked={open}/>
    </div>
  )
}

export default Home
