import React from "react";
function Street(){
    
    const Data=[{id:1,image:"/images/map-marker.png",name:"Dental Street 20199",info:"Denver, USA"},
    {id:2, image:"/images/clock.png",name:"Implants",info:"Mon - Sat: 8:00 - 19:00"},
    {id:3, image:"/images/phone.png",name:"+885 332 1568",info:"Call us now!"},
    {id:4, image:"/images/calendar.png",name:"Dental Street 20199",info:"Denver, USA"},
    





    ]
    return(
        <>

        <section>
          <div className="container-fluid Den">
           
          <div className="row implants pt-4">
          {Data.map((item) => (
            <div key={item.id} className="col-lg-3 col-md-3  d-lg-flex justify-content-center align-content-center d-none  ">
              
                <div> <img  key={item.id}src={`${item.image}`}  className="Clock"     alt=""/> </div>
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
export default Street;