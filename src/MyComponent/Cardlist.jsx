import React from "react";

import "./card.css"

const Data = [
  {
    id: 1,
    para: "Nullam lorem sem, viverra a rutrum sed, gravida mattis magna. Suspendisse vitae commodo quam. Quisque a enim et ante vulputate finibus.",
    name: "Jessica Brown",
    Pacient: "Pacient"
  },
  {
    id: 2,
    para: "Phasellus vehicula tempus orci vel consequat. Nullam lorem sem, viverra a rutrum sed, gravida mattis magna. Suspendisse vitae commodo quam. Quisque a enim et ante vulputate finibus nec laoreet ipsum.",
    name: "Jessica Brown",
    Pacient: "Pacient",
  },
  {
    id: 3,
    para: "Tempus orci vel consequat. Nullam lorem sem, viverra a rutrum sed, gravida mattis magna. Suspendisse vitae commodo quam. Quisque a enim et ante vulputate finibus.",
    name: "Jessica Brown",
    Pacient: "Pacient"
  }
];

const Card = ({ para, name, Pacient }) => {
  return (
    <div className="card">
      <h3>Testinomials</h3>
      <p>{para}</p>
      <h3>{name}</h3>
      <h3>{Pacient}</h3>
    </div>
  );
};

const CardList = () => {
 return (
  <>
    <div className="container">
      <div className="row g-4">
  {Data.map(item => (
    <div className="col-12 col-md-6 col-lg-4" key={item.id}>
      <Card para={item.para} name={item.name} Pacient={item.Pacient} />
    </div>
  ))}
</div>
      <div className="row  w-100  spoon">
        <div className="col-12 col-md-4 col-lg-4 ps-lg-5">
          <img src="/images/3 (1).jpg" className="img-fluid treat "alt="" />
        </div >
        <div className="col-12 col-md-4 col-lg-4 ps-lg-5">
          <img src="/images/2 (1).jpg"className="img-fluid treat" alt="" />
        </div>
        <div className="col-12 col-md-4 col-lg-4 ps-lg-5">
          <img src="/images/1 (1).jpg" className="img-fluid treat"alt="" />
        </div>
      </div>
    </div>
  </>
);
}
 


export default CardList;
