



export default function Home(props) {
    return (
        <section className="home flex" >
            
    <div className="home-container flex" >
         <div style={{flexBasis:"48%"}}>

   <p className="small-h fs-500 ff-sans-cond uppercase text-accent letter-spacing-1">So, you want to travel to space</p>
   <p className="larg-h fs-900 uppercase ff-serif">Space</p>
    <p className="text text-accent">
          Let’s face it; if you want to go to space, you might as well genuinely go to 
  outer space and not hover kind of on the edge of it. Well sit back, and relax 
  because we’ll give you a truly out of this world experience! 

    </p>
        </div>
        
         <div  >
                        {/* explore button */}
                      <a href="#" class="large-button text-dark fs-600 ff-serif bg-white uppercase">Explore</a>

                    </div>
    </div>
       

        </section>
    )
}