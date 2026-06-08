import React from 'react'
import img10 from "./assets/images/features.png"
function Content10() {
    return (
        <div>
            <section class="py-5">
                <div class="container mb-2">
                    <div class="text-center pb-5">
                        <h1>Discover Extra Features</h1>
                        <p class="text-secondary mx-auto w-50">
                            There are many variations of passages of Lorem Ipsum available, but the
                            majority have suffered alteration.
                        </p>
                    </div>
                    <div class="row align-items-center justify-content-center gx-2">
                        <div class="col-lg-4 leftcontent">
                            <div class="d-flex align-items-start justify-content-lg-end text-lg-end text-start mb-4 feature-item">
                                <div class="ms-3 order-lg-2">
                                    <div class="feature-icon1">
                                        <i class="bi bi-tools"></i>
                                    </div>
                                </div>
                                <div>
                                    <h6>Support 24/7</h6>
                                    <p class="text-secondary small mb-0">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae iure maiores iusto inventore voluptate hic architecto nihil, porro placeat doloribus?
                                    </p>
                                </div>
                            </div>
                            <div class="d-flex align-items-start justify-content-lg-end text-lg-end text-start mb-4 feature-item">
                                <div class="ms-3 order-lg-2">
                                    <div class="feature-icon1">
                                        <i class="bi bi-people"></i>
                                    </div>
                                </div>
                                <div>
                                    <h6>User Friendly</h6>
                                    <p class="text-secondary small mb-0">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae iure maiores iusto inventore voluptate hic architecto nihil, porro placeat doloribus?
                                    </p>
                                </div>
                            </div>
                            <div class="d-flex align-items-start justify-content-lg-end text-lg-end text-start mb-4 feature-item">
                                <div class="ms-3 order-lg-2">
                                    <div class="feature-icon1">
                                        <i class="bi bi-bell"></i>
                                    </div>
                                </div>
                                <div>
                                    <h6>Notifications</h6>
                                    <p class="text-secondary small mb-0">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae iure maiores iusto inventore voluptate hic architecto nihil, porro placeat doloribus?
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-3 text-center my-4 my-lg-0 px-lg-1">
                            <img src={img10} class="img-fluid phone-img" alt="features" />
                        </div>
                        <div class="col-lg-4 rightcontent">
                            <div class="d-flex align-items-start mb-4 rightcons">
                                <div class="me-3">
                                    <div class="feature-icon2">
                                        <i class="bi bi-chat-dots"></i>
                                    </div>
                                </div>
                                <div>
                                    <h6>Chat With Friends</h6>
                                    <p class="text-secondary small mb-0">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae iure maiores iusto inventore voluptate hic architecto nihil, porro placeat doloribus?
                                    </p>
                                </div>
                            </div>

                            <div class="d-flex align-items-start mb-4 rightcons">
                                <div class="me-3">
                                    <div class="feature-icon2">
                                        <i class="bi bi-universal-access"></i>
                                    </div>
                                </div>
                                <div>
                                    <h6>Accessibility</h6>
                                    <p class="text-secondary small mb-0">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae iure maiores iusto inventore voluptate hic architecto nihil, porro placeat doloribus?
                                    </p>
                                </div>
                            </div>

                            <div class="d-flex align-items-start mb-4 rightcons">
                                <div class="me-3">
                                    <div class="feature-icon2">
                                        <i class="bi bi-piggy-bank"></i>
                                    </div>
                                </div>
                                <div>
                                    <h6>Cost Control</h6>
                                    <p class="text-secondary small mb-0">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae iure maiores iusto inventore voluptate hic architecto nihil, porro placeat doloribus?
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

export default Content10