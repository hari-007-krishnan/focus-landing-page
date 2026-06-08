import React from 'react'

function Content11() {
    return (
        <div>
            <section className="videoplay">
                <div className="videoplay-content">
                    <div className="container text-center text-white">
                        <div className="play-btn mb-4" data-bs-toggle="modal" data-bs-target="#exampleModal">
                            <i className="bi bi-play-fill"></i>
                        </div>
                        <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel"
                            aria-hidden="true">
                            <div className="modal-dialog">
                                <div className="modal-content">
                                    <div className="modal-header bg-primary d-flex justify-content-center position-relative">
                                        <h1 className="modal-title fs-5 text-light" id="exampleModalLabel">Focus</h1>
                                        <button type="button" className="btn-close position-absolute end-0 me-3"
                                            data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>
                                    <div className="modal-body">
                                        <div className="ratio ratio-16x9">
                                            <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" allowfullscreen></iframe>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <h2 className="fw-bold">
                            Watch Our Video With Amazing Features
                        </h2>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Content11