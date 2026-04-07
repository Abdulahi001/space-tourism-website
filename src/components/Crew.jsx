
import { useState } from 'react';
import commander from '../img/crew/image-douglas-hurley.png';
import missionSpecialist from '../img/crew/image-mark-shuttleworth.png';
import pilot from '../img/crew/image-victor-glover.png';
import flightEngineer from '../img/crew/image-anousheh-ansari.png';
export default function Crew({ crew }) {
    const [activeCrew ,setActiveCrew] = useState("commander")
    const [index ,setIndex] = useState(0)
    console.log(crew)
    const crewImgs = [commander, missionSpecialist, pilot, flightEngineer]
    return (
        <section className="crew ">
            <div className="flex container  crew-container">
                
                <div className="crew-info " >
                  <h2 className="numbered-title" style={{marginBottom:"2rem"}}><span >02 </span>Meet Your Crew</h2>
                    <div className="information">
                        <h3 className="fs-600 uppercase  ff-serif" style={{marginBottom:"0.5rem"}}>{crew[index].role}</h3>
                    <h1 className="fs-650 text-white ff-serif uppercase letter-spacing-3 " style={{marginBottom:"2rem"}}>{crew[index].name}</h1>
                    <p className="fs-400 text-accent">{crew[index].bio}</p>
                    </div>
                       <div className="dot-indicators flex">

                          <button aria-selected={index === 0?"true":"false"} onClick={() => {  setIndex(0)}} ><span className="sr-only">slide title</span></button>

                          <button aria-selected={index === 1?"true":"false"} onClick={() => {  setIndex(1)}} ><span className="sr-only">slide title</span></button>

                          <button aria-selected={index === 2?"true":"false"} onClick={() => {  setIndex(2)}} ><span className="sr-only">slide title</span></button>

                          <button aria-selected={index === 3?"true":"false"} onClick={() => {  setIndex(3)}} ><span className="sr-only">slide title</span></button>
                         </div>
                </div>

                <picture >
                    <img src={crewImgs[index]} alt={crew[index].name} />
                </picture>
            </div>
        </section>
    )
}