import React from 'react';
import img3 from "./assets/images/1.png";
function content2() {
    return (
        <div>
            <section className="py-5 px-3 bg-custom">
                <div className="container position-relative">
                    <div className="row align-items-center min-vh-100 min-vh-lg-0">
                        <div className="col-md-6 ">
                            <h2 className="fw-bold mb-3">Mobile devices</h2>
                            <p className="text-muted mb-4">
                                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consectetur impedit alias tempora
                                quidem explicabo, aperiam tenetur ad sed quia, eligendi at nam nulla animi praesentium, ut
                                temporibus odio quos quisquam!
                            </p>
                            <p className="ps-3 mb-4 border-start border-3 border-primary text-primary">
                                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sunt fugit consectetur accusamus cum
                                repellendus explicabo commodi dolorem itaque, suscipit aspernatur.
                            </p>
                            <p className="text-muted mb-4">
                                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloribus nam est numquam voluptatum
                                consequuntur delectus quibusdam quam at amet vel.
                            </p>
                            <div className="text-center text-md-start">
                                <button className="btn btn-primary w-50">
                                    <i className="bi bi-cloud-arrow-down me-2"></i>
                                    Free version
                                </button>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <img src={img3} className="img-fluid  img3"/>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default content2