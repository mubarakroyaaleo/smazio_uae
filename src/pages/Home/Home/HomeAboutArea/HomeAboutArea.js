import React from 'react';

const HomeAboutArea = () => {
   return (
      <>
         <section className="about-area pt-120 pb-90">
            <div className="container">
               <div className="row">
                  <div className="col-xl-6 col-lg-5 about_left">
                     <div className="medical-icon-brand-2">
                        {/* <img src="img/about/medical-brand-icon-border.png" alt=""/> */}
                     </div>
                     <div className="about-left-side pos-rel mb-30">
                        <div className="about-front-img">
                           <img src="img/about/about-img.jpg" alt="" />
                        </div>
                        <div className="about-shape">
                           <img src="img/about/about-shape.png" alt="" />
                        </div>
                     </div>
                  </div>
                  <div className="col-xl-6 col-lg-7">
                     <div className="about-right-side pt-55 mb-30">
                        <div className="about-title mb-20">
                           <h5>About Smazio UAE</h5>
                           <h1>Crafting Smiles, Creating Confidence</h1>
                        </div>
                        <div className="about-text">
                           <p>At Smazio UAE, we believe every smile tells a unique story. Originating from the heart of Kerala, our founder, Dr. Abdul Musavvir Ahmed, established Smazio Smile Designers in Kottakkal, Malappuram, with a vision to provide exceptional dental care.At Smazio UAE, we believe every smile tells a unique story. Originating from the heart of Kerala, our founder, Dr. Abdul Musavvir Ahmed, established Smazio Smile Designers in Kottakkal, Malappuram, with a vision to provide exceptional dental care.</p>
                           <p>Expanding our expertise to the UAE, we offer a comprehensive range of services, from routine check-ups to advanced cosmetic treatments. Our team is dedicated to delivering personalized care that ensures your smile reflects your confidence.</p><br />
                        </div>
                        <div className="about-author d-flex align-items-center">
                           <div className="author-ava">
                              <img src="img/about/DR.musawir.png" alt="" />
                           </div>
                           <div className="author-desination">
                              <h4>DR.Musawir</h4>
                              <h6 style={{ color: "#00a265" }}>founder</h6>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>
      </>
   );
};

export default HomeAboutArea;