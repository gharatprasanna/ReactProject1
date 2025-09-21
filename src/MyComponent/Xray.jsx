import React from "react";
function Xray(){
    return(
        <>
           <section>
                <div className="d-sm-flex rays">
                    <div className="col-md-3 col-sm-6 fact">
				
                       <img src="/images/x-ray.png"  className="img-fluid ilogo" alt="" />
                        <h2 className="text-white">531</h2>
                        <span className="text-white info">X-rays</span>
                    </div>
                  
               
                <div className="col-md-3 col-sm-6 fact">
                     <img src="/images/image2.webp" className="img-fluid ilogo" alt="" />
                      <h2 className="text-white">14K</h2>
                       <span className="text-white info">Tooth Brushes</span>
                      
                   </div>
                
                <div className="col-md-3 col-sm-6 fact">
                   <img src="/images/image3.png" className="img-fluid ilogo" alt="" />
                      <h2 className="text-white">678</h2>
                       <span className="text-white info">Extractions</span>
                  
                   </div>
                    <div className="col-md-3 col-sm-6 fact">
                    <img src="/images/image4.png"  className="img-fluid ilogo"alt="" />
                      <h2 className="text-white">2134</h2>
                       <span className="text-white info">Happy Pacients</span>
                      
                   </div>

                </div>
                
            </section>
        </>
    )
}
export default Xray;