import React from 'react'
import './Card.css'

export default function Card({ img, name, baseLocation, isPopular }) {
    return (
        <div className='card'>
            <img src={img} alt={name} />
            <div>
                <h2>{name}
                    { isPopular == true && (<span>🔥</span>)}
                    { isPopular == true ? (<span>🔥</span>) : (<span>🤡</span>) }

                </h2>

                <p>{baseLocation}</p>
            </div>
        </div>
    )
}
