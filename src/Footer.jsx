import React from 'react'
function Footer() {
    return (
        <div>
            <footer>
                <section className="bg-dark">
                    <div className="container py-5 text-center">
                        <p className="text-light">Copyright © 2017 Focus. Designed by
                            <a href="#" className="link">Bogdan Preda</a>
                        </p>
                        <div className="d-flex justify-content-center gap-4 footer-icons">
                            <a href="#"><i className="bi bi-twitter"></i></a>
                            <a href="#"><i className="bi bi-pinterest"></i></a>
                            <a href="#"><i className="bi bi-facebook"></i></a>
                            <a href="#"><i className="bi bi-instagram"></i></a>
                            <a href="#"><i className="bi bi-skype"></i></a>
                        </div>
                    </div>
                </section>
            </footer>
        </div>
    )
}

export default Footer