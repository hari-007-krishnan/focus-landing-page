import React from "react";
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import img9 from "./assets/images/testimonials.jpg"
function Content9() {
  return (
    <section className="py-4 backgrounds">
      <div className="container">

        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          loop={true}
          speed={600}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          className="testimonialSwiper"
        >

          <SwiperSlide>
            <div className="text-center testimonial-item">
              <img
                src={img9}
                className="profile-img"
                alt="profile"
              />
              <h5>Jennifer Smith</h5>
              <span className="role">App Magazine Editor</span>
              <p className="text-secondary mt-3 pb-2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam eum possimus, minima corporis nulla reiciendis.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="text-center testimonial-item">
              <img
                src={img9}
                className="profile-img"
                alt="profile"
              />
              <h5>John Doe</h5>
              <span className="role">UI Designer</span>
              <p className="text-secondary mt-3 pb-2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consectetur molestiae sit ratione dolor vitae odit.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="text-center testimonial-item">
              <img
                src={img9}
                className="profile-img"
                alt="profile"
              />
              <h5>John Doe</h5>
              <span className="role">UI Designer</span>
              <p className="text-secondary mt-3 pb-2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consectetur molestiae sit ratione dolor vitae odit.
              </p>
            </div>
          </SwiperSlide>

        </Swiper>

      </div>
    </section>
  );
}

export default Content9;
