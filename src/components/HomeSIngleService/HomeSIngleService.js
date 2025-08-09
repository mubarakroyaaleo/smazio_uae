import React from 'react';
import { Link } from 'react-router-dom';
import servicesData from '../../data/services.json';

const HomeSIngleService = () => {
   return (
      <>
         {servicesData.services.map((service, index) => (
            <div  key={index} className="col-xl-4 col-lg-6 col-md-6">
               <div style={{height: "500px"}} className={service.border_class ? `service-box ${service.border_class} text-center mb-30` : 'service-box text-center mb-30'}>
                  <div className="service-thumb">
                     <img  src={service.icon} alt=""/>
                  </div>
                  <div className="service-content">
                     <h3><Link to="/servicesDetails">{service.title}</Link></h3>
                     <p>{service.description}</p>
                     <Link className="service-link" to="/servicesDetails">Read More</Link>
                  </div>
               </div>
            </div>
         ))}
      </>
   );
};

export default HomeSIngleService;