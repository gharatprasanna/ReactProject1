import React from "react";
function Footer(){
    const Data1=[
        { id : 1 ,lists:"Dental Implants"},
        { id : 2,lists:"Braces"},
        { id : 3 ,lists:"Visdon Theet"},
        { id : 4 ,lists:"Porcelain Veneers"},
        { id : 5,lists:"Teeth Whitening"},
        { id : 6 ,lists:"Dental Bridges"},
    ]
    const Data2=[
        {id:1,lists:"Monday"},
        {id:2,lists:"Tuesday"},
        {id:3,lists:"Wednesday"},
        {id:4,lists:"Thursday"},
        {id:5,lists:"Friday"},
        {id:5,lists:"Sunday	"},
       

     
    ]
    
    return(
        <>
        <footer>
                <section className="mainFooter">
                    <div className="row">
                       <div className= " col-12 col-lg-4  col-md-4  tempus">
                         <img src="/images/logo-light.png" alt="" />
                        <p className="w-100">Phasellus vehicula tempus orci vel consequat. Nullam lorem sem, viverra a rutrum sed, gravida mattis magna. Suspendisse vitae commodo quam. Quisque a enim et ante vulputate finibus nec laoreet ipsum.

                        </p>
                       </div>
                       <div className="col-12 col-lg-4  col-md-4 tempus">
                     <h3 className="text-white">Our Services</h3>
                     <ul>
                        { Data1.map((item)=>
                    <li key={item.id}>{item.lists}</li>
                       ) }
                     </ul>
                       </div>
                     
                       <div className="row col-12 col-lg-4  col-md-4">
                           
                       <div className=" col-6 col-lg-6 col-md-6">
                        <h3 className="text-white">Opening Hours</h3>
                         <ul className="tempus">
                           {
                            Data2.map((item)=>(
                                <li key={item.id}>{item.lists}</li>
                            )

                            )
                           }
                          
                        </ul>
                       </div>
                       <div className=" col-6 col-lg-6 col-md-6">
                        <ul className="tempus pt-5">
                            <li>8:00am - 12:00pm</li>
                            <li>8:00am - 12:00pm</li>
                            <li>8:00am - 12:00pm</li>
                            <li>8:00am - 12:00pm</li>
                            <li>8:00am - 12:00pm</li>
                            <li>8:00am - 12:00pm</li>
                        </ul>

                       </div>

                       </div>
                    </div>
                </section>
            </footer>
        
        
        </>
    )
}
export default Footer;