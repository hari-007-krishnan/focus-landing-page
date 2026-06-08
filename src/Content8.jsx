import React from 'react';
import "swiper/css";
import "swiper/css/pagination";
import img7 from "./assets/images/7.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

function Content8() {
  return (
    <div>
      <section className="background py-5 ">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12 text-center">
            <h2 className="text-light pb-2 heading">Explore latest projects</h2>
            <p className="text-light team-text pb-5">Lorem ipsum dolor sit amet consectetur adipisicing
              elit. Quae nesciunt voluptate inventore consectetur qui aliquam nisi repellendus. Necessitatibus,
              iure veniam.</p>
          </div>
          <div className="swipers">
            <Swiper
              modules={[Pagination, Autoplay]}
              centeredSlides={true}
              spaceBetween={30}
              loop={true}
              speed={600} 
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              breakpoints={{
                0: {
                  slidesPerView: 1.2,
                },
                576: {
                  slidesPerView: 1.8,
                },
                768: {
                  slidesPerView: 2.5,
                },
                1024: {
                  slidesPerView: 3.8,
                },
              }}
              className="projectSwiper"
            >
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7"/>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7"/>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7"/>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7"/>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7" />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7"/>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7"/>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7"/>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="project-card">
                    <img src={img7} className="img-fluid img7"/>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Content8