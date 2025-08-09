import React from 'react';
import HomeSIngleService from '../../../../components/HomeSIngleService/HomeSIngleService';

const HomeServices = () => {
   return (
      <>
         <section className="servcies-area gray-bg pt-115 pb-90">
            <div className="container">
               <div className="row">
                  <div className="col-xl-8 offset-xl-2 col-lg-10 offset-lg-1">
                     <div className="section-title text-center pos-rel mb-75">
                        <div className="section-icon">
                        <img style={{ width: "250px", height: "250px", opacity: "0.2" }} className="section-back-icon" src="img/section/tooth.svg" alt=""/>

                        </div>
                        <div className="section-text pos-rel home_ser_title">
                           <h5>Specialties</h5>
                           <h1>Dental Services
                           Comprehensive Smile Care</h1>
                        </div>
                        <div className="section-line pos-rel">
                           {/* <img style={{color: "#00a265"}} src="img/shape/section-title-line.png" alt=""/> */}
                           <div style={{width: "40px", height: "3px", backgroundColor: "#00a265", display: "inline-block", marginRight: "8px"}}></div><div style={{width: "40px", height: "3px", backgroundColor: "#00a265", display: "inline-block", marginRight: "8px"}}></div><div style={{width: "40px", height: "3px", backgroundColor: "#00a265", display: "inline-block"}}></div>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="row">

                  <HomeSIngleService  />

               </div>
            </div>
         </section>
      </>
   );
};

export default HomeServices;