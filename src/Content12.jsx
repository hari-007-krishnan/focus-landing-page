import React from 'react'
function Content12() {
    return (
        <div>
            <section className="py-5">
                <div className="container">
                    <div className="row  justify-content-center cards">
                        <div className="col-md-12 text-center">
                            <h1 className="pb-3 pt-5">Greatest pricing plans</h1>
                            <p className="text-secondary w-lg-50 w-50 w-md-75 mx-auto">there are many variation of passages of lorem
                                ipsum available but the majority have suffered alteration,by injected humour,or new randomised
                                words </p>
                        </div>
                        {/* STANDARD */}
                        <div className="col-12 col-sm-6 col-md-auto col-lg-auto d-flex justify-content-center pricing">
                            <div className="card pricing-card1 project-card2 text-center">
                                <div className="card-body">
                                    <h6 className="text-uppercase">Standard</h6>
                                    <h1 className="price">$12</h1>
                                    <p className="text-muted">6 Months</p>
                                    <button className="btn btn-primary mt-3">Get Started</button>
                                    <ul className="list-unstyled mt-4 text-muted">
                                        <li>50 GB Bandwidth</li>
                                        <li>10 Themes</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* SILVER */}
                        <div className="col-12 col-sm-6 col-md-auto col-lg-auto d-flex justify-content-center pricing">
                            <div className="card pricing-card2 project-card2 text-center">
                                <div className="card-body">
                                    <h6 className="text-uppercase">Silver</h6>
                                    <h1 className="price">$20</h1>
                                    <p className="text-muted">12 Months</p>
                                    <button className="btn btn-primary mt-3">Get Started</button>
                                    <ul className="list-unstyled mt-4 text-muted">
                                        <li>200 GB Bandwidth</li>
                                        <li>Unlimited Experiences</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* GOLD */}
                        <div className="col-12 col-sm-6 col-md-auto col-lg-auto d-flex justify-content-center pricing">
                            <div className="card pricing-card3 project-card3 text-center">
                                <div className="card-body">
                                    <h6 className="text-uppercase text-light">Gold</h6>
                                    <h1 className="price text-light">$99</h1>
                                    <p className="text-light">Unlimited</p>
                                    <button className="btn btn-outline-light mt-3">Get Started</button>
                                    <ul className="list-unstyled mt-4 text-light">
                                        <li>Unlimited Bandwidth</li>
                                        <li>All Experiences</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Content12