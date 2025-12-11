import React from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import ProductList from '../assets/containers/ProductList/ProductList'
import Banner from '../components/Banner/Banner'

function Home() {
  return (
    <div>
      <Banner/>
      <div className='item'></div>
      <ProductList/>
    </div>
  )
}

export default Home
