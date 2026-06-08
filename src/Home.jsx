import React from 'react'
import Navigator from './Navigator'
import img2 from "./assets/images/2.png";
function Home({ servicesRef, pricingRef ,teamRef, aboutRef, homeRef, contactRef}) {
  return (
    <div className="">
    <Navigator  servicesRef={servicesRef}
        pricingRef={pricingRef}
        teamRef={teamRef}
        aboutRef={aboutRef}
        homeRef={homeRef}
        contactRef={contactRef}/>
      <section className="homepage px-2 ">
        <div className="container position-relative content">
          <div className="row g-0 align-items-center  content">
            <div className="col-md-6 px-md-1 home-data">
              <h2 className="text-light">Ready to promote your new business with focus</h2>
              <p className="text-light">Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates,
                maxime dignissimos. Excepturi sequi totam repudiandae delectus sed corporis possimus iure.
              </p>
              <div className="custom-btn">
                <button className="btn btn-outline-light rounded  btn-lg">
                  <i className="bi bi-cloud-arrow-down dwnld-btn"></i>
                  Download
                </button>
              </div>
            </div>
            <div className="col-md-6 position-relative">
              <img src={img2} className="hero-image " />
            </div>
          </div>
        </div>
      </section>
      <section className="featured-strip">
        <div className="container featured-content">
          <span className="label">As featured in:</span>
          <span className="logo envato">envato</span>
          <span className="logo dribbble">dribbble</span>
          <span className="logo behance">Behance</span>
        </div>
      </section>
    </div>
  )
}

export default Home