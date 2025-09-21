import React from "react"
import Navbar from "./MyComponent/Navbar"
import Dentist from "./MyComponent/Dentist"
import Appointment from "./MyComponent/Appointment"
import Teeth from "./MyComponent/teeth"
import Xray from "./MyComponent/Xray"
import Services from "./Services"
import ServiceImg from "./MyComponent/ServiceImg"
import CardList from "./MyComponent/Cardlist"
import News from "./MyComponent/News"
import Footer from "./Footer"
import Street from "./MyComponent/Street"



function App() {


  return(
    <>
   <Navbar/>
   <Street/>
     <Dentist/>
     <Appointment/>
     <Teeth/>
     <Xray/>
   <Services/>
   <ServiceImg/>
   <CardList/>
   <News/>
   <Footer/>

    </>
  )
}

export default App
