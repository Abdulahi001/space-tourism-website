import { useState } from "react"
import launchVehiclePortrait from '../img/technology/image-launch-vehicle-portrait.jpg';
import capsulePortrait from '../img/technology/image-space-capsule-portrait.jpg';
import spaceportPortrait from '../img/technology/image-spaceport-portrait.jpg';

import launchVehiclelandscape from '../img/technology/image-launch-vehicle-landscape.jpg';
import capsulelandscape from '../img/technology/image-space-capsule-landscape.jpg';
import spaceportlandscape from '../img/technology/image-spaceport-landscape.jpg';


export default function Technology(props) {
    const [activeTech, setActiveTech] = useState(0)
    console.log(props.technology)

    const techImages = [launchVehiclePortrait, spaceportPortrait, capsulePortrait]
    const techImagesLandscape = [launchVehiclelandscape, spaceportlandscape, capsulelandscape]
    return (
        <section className="technology">
 
            <div className="tech-container container">
                <h2 className="numbered-title" ><span >03 </span> space launch 101</h2>

                <div className="main-section container flex">
                    <div className="left-content">
                          <div className="number-indicators flex" >

                          <button aria-selected={activeTech === 0} onClick={() => setActiveTech(0)} className="bg-dark text-white ff-sans-cond">1</button>

                          <button aria-selected={activeTech === 1} onClick={() => setActiveTech(1)} className="bg-dark text-white ff-sans-cond">2</button>

                          <button aria-selected={activeTech === 2} onClick={() => setActiveTech(2)} className="bg-dark text-white ff-sans-cond">3</button>

                         </div>
                         <div className="content">
                            <small className="text-accent uppercase">the terminology...</small>
                            <h3 className="text-white ff-serif uppercase letter-spacing-2 fs-700">{props.technology[activeTech].name}</h3>
                            <p className="fs-200 ff-sans-normal text-accent uppercase">{props.technology[activeTech].description}</p>

                         </div>
                    </div> 
                    <picture>
                        <source srcSet={techImagesLandscape[activeTech]} media="(max-width: 64rem)" />
                        <img src={techImages[activeTech]} alt={props.technology[activeTech].name} />
                    </picture>
                
                </div>
            </div>
          
        </section>
    )
}