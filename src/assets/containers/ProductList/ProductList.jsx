import React, { useEffect, useState } from 'react'
import Card from "../../../components/Card/Card"
import { apiClient } from '../../../axios/apiClient'
import "./Product.scss"


function ProductList() {
  const [list,setList] = useState([])


  async function getProduct() {
    try {
      const res = await apiClient.get(`/products`)
      console.log(res);
      setList(res.data.products)

    } catch (error) {
      console.log(error);

    }
  }

  useEffect(() => {
    getProduct()
  }, [])

  return (
    <div className='list'>
        {
          list.map((item)=>
          <Card key={item.id} data={item}/>
          )
        }
    </div>
  )
}

export default ProductList
