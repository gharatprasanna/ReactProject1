import React from "react";
function Services(){
    
    const Data=[{id:1,image:"/images/teeth1.png",name:"Crowns Bridges",info:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sem per venenatis turpis."},
    {id:2, image:"/images/teeth2.png",name:"Implants",info:"Phasellus vehicula tempus orci vel consequat. Nullam lorem sem, viverra a rutrum sed"},
    {id:3, image:"/images/teeth3.png",name:"Teeth Whitening",info:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sem per venenatis turpis."},
    {id:4, image:"/images/teeth4.png",name:"Root Canals",info:"Phasellus vehicula tempus orci vel consequat. Nullam lorem sem, viverra a rutrum sed"},
    {id:5,image:"/images/teeth5.png",name:"Wisdom Teeths",info:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sem per venenatis turpis."},
    {id:6,image:"/images/teeth6.png",name:"Braces",info:"Nullam lorem sem, viverra a rutru m sed, gravida mattis magna. Suspendisse vitae commodo"},





    ]
    return(
        <>

        <section>
          <div className="container-fluid Services">
            <h3 className="text-center text-dark">Our Services</h3>
          <div className="row">
          {Data.map((item) => (
            <div key={item.id} className="col-lg-4 col-md-6 mb-4 d-lg-flex p-5">
              
                <div> <img  key={item.id}src={`${item.image}`}  className="teeth"     alt=""/> </div>
               <div>
                 <h4>{item.name}</h4>
                <p className="p-3">{item.info}</p>
               </div>
            
            </div>
          ))}
        </div>
                
           





</div>

            </section>
        </>
    )
}
export default Services;