import React from 'react'
import img6 from "./assets/images/6.jpg";
function Content7() {
    return (
        <div>
            <section className="">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-6 ps-0">
                            <img src={img6} className="img-fluid"/>
                        </div>
                        <div className="col-md-6 py-5">
                            <div className="accordion-item border-0" id="accordionPanelsStayOpenExample">
                                <div className="accordion-items py-2">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#panelsStayOpen-collapseOne" aria-expanded="true"
                                            aria-controls="panelsStayOpen-collapseOne">
                                            <i className="bi bi-rocket-takeoff-fill fs-4"></i>
                                            <span className="text-secondary ps-3 ">is the app available in all countries</span>
                                        </button>
                                    </h2>
                                    <div id="panelsStayOpen-collapseOne" className="accordion-collapse collapse show">
                                        <div className="accordion-body py-3">
                                            l appearance, as well as the showing and hiding via CSS transitions. You can modify
                                            any of
                                            this with custom CSS or overriding our default variables. It’s also worth noting
                                            that just about any
                                            HTML can go within the, though the transition does limit overflow.
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-items py-2">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#panelsStayOpen-collapseTwo" aria-expanded="false"
                                            aria-controls="panelsStayOpen-collapseTwo">
                                            <i className="bi bi-trophy-fill"></i>
                                            <span className="text-secondary ps-3 ">How can i manage or stop the notification i
                                                recieve?
                                            </span>
                                        </button>
                                    </h2>
                                    <div id="panelsStayOpen-collapseTwo" className="accordion-collapse collapse">
                                        <div className="accordion-body py-3">
                                            the overall appearance, as well as the showing and hiding via CSS transitions. You
                                            can
                                            modify any of this with custom CSS or overriding our default variables. It’s also
                                            worth noting that
                                            just about any HTML can go within the , though the transition does limit
                                            overflow.
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-items py-2">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#panelsStayOpen-collapseThree" aria-expanded="false"
                                            aria-controls="panelsStayOpen-collapseThree">
                                            <i className="bi bi-gift-fill"></i>
                                            <span className="text-secondary ps-3 ">Can i use the subscription on more than one
                                                device?
                                            </span>
                                        </button>
                                    </h2>
                                    <div id="panelsStayOpen-collapseThree" className="accordion-collapse collapse">
                                        <div className="accordion-body py-3">
                                            It is hidden by default, until the
                                            collapse plugin adds the appropriate classNamees that we use to style each element.
                                            These classNamees
                                            control the overall appearance, as well as the showing and hiding via CSS
                                            transitions. You can
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-items py-2">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#panelsStayOpen-collapseFour" aria-expanded="false"
                                            aria-controls="panelsStayOpen-collapseFour">
                                            <i className="bi bi-leaf-fill"></i>
                                            <span className="text-secondary ps-3">Can i use the subscription on more than one device
                                            </span>
                                        </button>
                                    </h2>
                                    <div id="panelsStayOpen-collapseFour" className="accordion-collapse collapse">
                                        <div className="accordion-body py-3">
                                            It is hidden by default, until the
                                            collapse plugin adds the appropriate classNamees that we use to style each element.
                                            These classNamees
                                            control the overall appearance, as well as the showing and hiding via CSS
                                            transitions. You can
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Content7