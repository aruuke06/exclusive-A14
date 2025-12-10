import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "./Banner.scss"
import mainImage from "../../assets/svg/main.png"
import Button from 'react-bootstrap/Button';
import Carousel from 'react-bootstrap/Carousel';
import { apiClient } from '../../axios/apiClient';


function Banner() {
    const [category, setCategory] = useState([])

    async function getCategory() {
        try {
            const res = await apiClient.get(`/products/categories`)
            console.log(res);
            setCategory (res.data)

        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        getCategory()
    }, [])

    return (
        <div className='banner'>
            <div className='sidebar'>
                <ul>
                   {
                    category.map((item)=>(
                        <li key={item.slug} >{item.name}</li>
                    ))
                   }

                </ul>
            </div>


            <div className='carusel'>

                <Carousel >
                    <Carousel.Item>
                        {/* <ExampleCarouselImage text="First slide" /> */}
                        <img src={mainImage} alt="" />
                        <Carousel.Caption>
                            <h3>First slide label</h3>
                            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item>
                        {/* <ExampleCarouselImage text="Second slide" /> */}
                        <img src={mainImage} alt="" />
                        <Carousel.Caption>
n<h3>Second slide label</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item>
                        {/* <ExampleCarouselImage text="Third slide" /> */}
                        <img src={mainImage} alt="" />
                        <Carousel.Caption>
                            <h3>Third slide label</h3>
                            <p>
                                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                            </p>
                        </Carousel.Caption>
                    </Carousel.Item>
                </Carousel>

            </div>
        </div>
    )
}

export default Banner
