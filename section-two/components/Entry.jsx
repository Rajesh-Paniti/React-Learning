import React from "react";
import location from '../../public/gps_10577666.png'

const Entry = (props) => {
    return (
        <article className="journal-entry">
          <div className="main-image-container">
            <img 
              src={props.img.src} 
              alt={props.img.alt} 
              className="main-image"
            />
          </div>
          <div className="info">
            <img 
              src={location} 
              className="marker"/>
            <span>
              <b>{props.country}</b>
            </span>
            <a 
              href={props.googleMapsLink} 
              className="mapLink">view on Google Maps</a>
            <h1>{props.title}</h1>
            <p 
              className="date">
                <b>{props.dates} </b>
            </p>
            <p>{props.text}</p>
          </div>
        </article>
    )
}

export default Entry;