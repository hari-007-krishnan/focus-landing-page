import React, { useEffect } from 'react';
import login from './login';
import { Link } from 'react-router-dom';
function Navigator({ servicesRef, pricingRef, teamRef, aboutRef, homeRef, contactRef}) {
    useEffect(() => {
        const navbar = document.querySelector(".navbar");

        const handleScroll = () => {
            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    const scrollToServices = (e) => {
        e.preventDefault();
        servicesRef.current.scrollIntoView({ behavior: "smooth" });
    };

    const scrollToPricing = (e) => {
        e.preventDefault();
        pricingRef.current.scrollIntoView({ behavior: "smooth" });
    };
    const scrollToteam = (e) => {
        e.preventDefault();
        teamRef.current.scrollIntoView({ behavior: "smooth" });
    };
    const scrollToabout = (e) => {
        e.preventDefault();
        aboutRef.current.scrollIntoView({ behavior: "smooth" });
    };
    const scrollTohome = (e) => {
        e.preventDefault();
        homeRef.current.scrollIntoView({ behavior: "smooth" });
    };
    const scrollTocontact = (e) => {
        e.preventDefault();
        contactRef.current.scrollIntoView({ behavior: "smooth" });
    };
    return (
        <header>
            <nav className="navbar navbar-expand-lg fixed-top navbar-custom navbar-dark">
                <div className="container-fluid position-relative px-3">
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                        aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="justify-content-start">
                        <a className="navbar-brand text-light fw-bold fs-3 ps-5 ">
                            Focus
                        </a>
                    </div>
                    <div className="collapse navbar-collapse mt-lg-0 justify-content-end " id="navbarSupportedContent">
                        <ul className="navbar-nav gap-4 text-start nav-items ">
                            <li className="nav-item "><a className="nav-link text-light" href="#" onClick={scrollTohome}>Home</a></li>
                            <li className="nav-item "><a className="nav-link text-light" href="#" onClick={scrollToabout}>About</a></li>
                            <li className="nav-item "><a className="nav-link text-light" href="#" onClick={scrollTocontact}>Contact</a></li>
                            <li className="nav-item "><a className="nav-link text-light" href="#" onClick={scrollToPricing}>Pricing</a></li>
                            <li className="nav-item "><a className="nav-link text-light" href="#" onClick={scrollToteam}>Team</a></li>
                            <li className="nav-item "><a className="nav-link text-light" href="#" onClick={scrollToServices}>Services</a></li>
                        </ul>
                        <div className="text-start text-lg-center pt-4 pt-lg-0 ps-lg-4 mb-2">
                            <Link to="/login" className="btn btn-outline-light px-4 btn-custom">Login</Link>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Navigator