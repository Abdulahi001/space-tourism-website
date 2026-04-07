import { useState } from 'react';
import moonImage from '../img/destination/image-moon.png';
import marsImage from '../img/destination/image-mars.png';
import europaImage from '../img/destination/image-europa.png';
import titanImage from '../img/destination/image-titan.png';

export default function Destination(props) {
    const [activeDestination, setActiveDestination] = useState("Moon")
    const [index, setIndex] = useState(0)
    const destinationImages = [moonImage, marsImage, europaImage, titanImage];
    console.log(props.destinations)
    
  return (
    <section className="destination ">

      <div className="destination-container flex container">

        <div className="section-1">
          <h2 className="numbered-title" ><span >01 </span>pic your destination</h2>
          <picture>
            <img src={destinationImages[index]} alt={props.destinations[index].name} />
          </picture>
        </div>

        <div className="section-2">
          <div className="intractive-tabs underline-indicators flex">
            <button
            onClick={() => {
                
                setIndex(0)
            }}
              aria-selected={index == 0?"true":"false"}
              className=" text-accent uppercase letter-spacing-2"
            >
              Moon
            </button>
            <button
            onClick={() => {
              
                setIndex(1)
            }}
              aria-selected={index == 1?"true":"false"}
              className=" text-accent uppercase letter-spacing-2"
            >
              Mars
            </button>
            <button
            onClick={()=> {
                
                setIndex(2)
            }}
              aria-selected={index == 2?"true":"false"}
              className=" text-accent uppercase letter-spacing-2"
            >
              Europa
            </button>
            <button
            onClick={()=> {
              
                setIndex(3)
            }}
              aria-selected={index == 3?"true":"false"}
              className=" text-accent uppercase letter-spacing-2"
            >
              Titan
            </button>
          </div>
          <p className="title fs-800 ff-serif uppercase">{props.destinations[index].name}</p>
          <p className='discription text-accent fs-300'>
           {props.destinations[index].description}
          </p>

          
          <div className="distance-time">
            <div className="distance">

          <p className="fs-200 ff-sans-cond letter-spacing-3">Avg. Distance</p>
          <p className="fs-500 ff-serif uppercase">{props.destinations[index].distance}</p>
            </div>

            <div className="time">

          <p className="fs-200 ff-sans-cond letter-spacing-3">Est. travel</p>
          <p className="fs-500 ff-serif uppercase">{props.destinations[index].travel}</p>
            </div>

          </div>


        </div>
      </div>
    </section>
  );
}
