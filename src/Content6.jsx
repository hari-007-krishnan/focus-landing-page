import React from 'react'
import img5 from "./assets/images/5.png";
function Content6() {
    return (
        <div>
            <section className="bg py-5 body">
                <div className="container">
                    <div className="text-center py-5">
                        <h2>Discover our services</h2>
                        <p className="text-secondary team-text pt-2">there are many variation of passengers
                            of
                            lorem ipsum available,but majority have suffered alteration,by injected humour or new randomized
                            words.
                        </p>
                    </div>
                    <div className="col-12">
                        <img src={img5} className="w-100 img5" />
                    </div>
                    <div className="row g-5">
                        <div className="col-md-4 py-2 px-3">
                            <div className="d-flex align-items-start gap-3 px-3">
                                <i className="bi bi-tools feature-icon"></i>
                                <div>
                                    <h5>Support 24/7</h5>
                                    <p className="text-secondary mb-0">
                                        Utise wisi enim minim veniam, quis tation ullamcorper suscipit et loboti nisl consequat.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 py-2 px-3">
                            <div className="d-flex align-items-start gap-3 px-3">
                                <i className="bi bi-people feature-icon"></i>
                                <div>
                                    <h5>User Friendly</h5>
                                    <p className="text-secondary mb-0">
                                        Utise wisi enim minim veniam, quis tation ullamcorper suscipit et loboti nisl consequat.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 py-2 px-3">
                            <div className="d-flex align-items-start gap-3 px-3">
                                <i className="bi bi-bell feature-icon"></i>
                                <div>
                                    <h5>Notifications</h5>
                                    <p className="text-secondary mb-0">
                                        Utise wisi enim minim veniam, quis tation ullamcorper suscipit et loboti nisl consequat.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 py-2 px-3">
                            <div className="d-flex align-items-start gap-3 px-3">
                                <i className="bi bi-chat-dots feature-icon"></i>
                                <div>
                                    <h5>Chat With Friends</h5>
                                    <p className="text-secondary mb-0">
                                        Utise wisi enim minim veniam, quis tation ullamcorper suscipit et loboti nisl consequat.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 py-2 px-3">
                            <div className="d-flex align-items-start gap-3 px-3">
                                <i className="bi bi-universal-access feature-icon"></i>
                                <div>
                                    <h5>Accessibility</h5>
                                    <p className="text-secondary mb-0">
                                        Utise wisi enim minim veniam, quis tation ullamcorper suscipit et loboti nisl consequat.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 py-2 px-3">
                            <div className="d-flex align-items-start gap-3 px-3">
                                <i className="bi bi-piggy-bank feature-icon"></i>
                                <div>
                                    <h5>Cost Control</h5>
                                    <p className="text-secondary mb-0">
                                        Utise wisi enim minim veniam, quis tation ullamcorper suscipit et loboti nisl consequat.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Content6