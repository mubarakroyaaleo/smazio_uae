import React from 'react';
import { Link } from 'react-router-dom';
import useGlobalContext from '../../hooks/useGlobalContext';

const HomeHeroSingleSlide = ({ bg_className}) => {
   const videoPopup = useGlobalContext();
   const {setIsOpen} = videoPopup
   return (
      <>
         <div className={`single-slider slider-height d-flex align-items-center slider_bg_${bg_className}`}>
            <div className="container">
               <div className="row">
                  <div className="col-xl-6 col-lg-8 col-md-10">
                     <div className="hero-text">
                        <div className="hero-slider-caption ">
                           <h5>We craft confident smiles with care.  </h5>
                           <h1>Your Smile & Our Expertise.</h1>
                           <p> At Smazio UAE, we believe every smile tells a story. From routine check-ups to advanced cosmetic treatments, our team is dedicated to giving you the confidence and care you deserve.  
                           Rooted in Kerala and committed to excellence in the UAE, we combine expertise, technology, and compassion to deliver smiles that truly shine.</p>
                        </div>
                        <div className="hero-slider-btn">
                           <Link to="/contact" className="primary_btn btn-icon ml-0"><span>+</span>Make Appointment</Link>

                           <button onClick={() => setIsOpen(true)}
                              className="play-btn popup-video"><i className="fas fa-play"></i></button>

                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </>
   );
};

export default HomeHeroSingleSlide;