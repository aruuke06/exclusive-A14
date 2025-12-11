import React from 'react'
import "./Card.scss"
import com from "../../assets/image/com.svg"
import { data } from 'react-router-dom'
import { FaRegHeart } from "react-icons/fa";




function Card({ data }) {


    return (

        <div>
            <div className="card">
                <span className="card__badge">-40%</span>

                <div className="icons">
                    <FaRegHeart />
                   
                 </div>


                <div className="card__image">
                    <img src={data.thumbnail} alt="" />
                </div>

                <button className='bts'>Add To Cart</button>

                <h3 className="card__title">HAVIT HV-G92 Gamepad</h3>

                <div className="card__prices">
                    <span className="card__price--new">$120</span>
                    <span className="card__price--old">$160</span>
                </div>

                <div className="card__rating">
                    <span className="stars">★★★★★</span>
                    <span className="reviews">(88)</span>
                </div>
            </div>
        </div>
    )
}

export default Card
