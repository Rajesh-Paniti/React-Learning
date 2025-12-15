import React from "react";
import location from '../../public/gps_10577666.png'
import mountain from '../../public/Screenshot 2025-12-13 190146.png'

const Entry = () => {
    return (
        <article className="journal-entry">
          <div className="main-image-container">
            <img src={mountain} alt="mount fuji image" className="main-image"/>
          </div>
          <div className="info">
            <img src={location} alt="" className="marker"/>
            <span><b>Japan</b> </span>
            <a href="#">view on Google Maps</a>
            <h1>Mount Fuji</h1>
            <p className="date"><b>12 Jan, 2021 - 24 Jan, 2021</b></p>
            <p>Mount Fuji is the tallest mountain in Japan, standing at 3776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.</p>
          </div>
        </article>
    )
}

export default Entry;