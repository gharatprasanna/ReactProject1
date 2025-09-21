import React from "react";
import "./Dentist.css"
function ServiceImg(){
     const data=[
        { id:1,image:"/images/1.jpg"},
        {id:2,image:"/images/2.jpg"},
         {id:3,image:"/images/3.jpg"},
         {id:4,image:"/images/4.jpg"}
     ]
    return(
        <>
        <section>
    <div className="row">
       {
            data.map((item)=>(
                  <div  className=" col-12 col-md-3 col-lg-3">

               <img  key={item.id}src={`${item.image}`}  className="treatment"     alt=""/> 
               </div>
            ))
        } 
            
        </div>
        
       
        
       
 
</section>
        </>
    )
}
export default ServiceImg;