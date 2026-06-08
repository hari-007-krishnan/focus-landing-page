import React from 'react'
import img5 from "./assets/images/4.jpg";

function Content5() {
    return (
        <div>
            <section className="py-5 px-5">
                <div className="container">
                    <div className="text-center py-5">
                        <h2>The Team Behind Focus</h2>
                        <p className="text-secondary team-text">there are many variation of passengers
                            of
                            lorem ipsum available,but majority have suffered alteration,by injected humour or new randomized
                            words.
                        </p>
                    </div>
                    <div className="row g-4 justify-content-center">
                        <div className="col-12 col-sm-6 col-md-3">
                            <div className="card team-card h-100 mx-auto">
                                <img src={img5} className="card-custom" alt="profile" />
                                <div className="card-body  text-center">
                                    <h5>jennifer</h5>
                                    <a className="text-decoration-none">web designer</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-md-3">
                            <div className="card team-card h-100 mx-auto">
                                <img src={img5} className="card-custom" alt="profile" />
                                <div className="card-body  text-center">
                                    <h5>jennifer</h5>
                                    <a className="text-decoration-none">web designer</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-md-3">
                            <div className="card team-card h-100 mx-auto">
                                <img src={img5} className="card-custom" alt="profile" />
                                <div className="card-body  text-center">
                                    <h5>jennifer</h5>
                                    <a className="text-decoration-none">web designer</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-md-3">
                            <div className="card team-card h-100 mx-auto">
                                <img src={img5} className="card-custom" alt="profile" />
                                <div className="card-body  text-center">
                                    <h5>jennifer</h5>
                                    <a className="text-decoration-none">web designer</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Content5