import React from 'react';
import img4 from "./assets/images/3.png";
function Content3() {
  return (
    <div>
         <section className="py-5 px-3">
        <div className="container">
            <div className="row">
                <div className="col-md-6 image4">
                    <img src={img4} className="img-fluid img4"/>
                </div>
                <div className="col-md-6 py-5 ">
                    <h3>Responsive Design</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi ex molestias repellendus
                        recusandae blanditiis quasi suscipit commodi sed voluptas similique nulla dolor debitis sint
                        mollitia sapiente accusantium corrupti, necessitatibus beatae. Voluptatem officia velit illum
                        placeat nulla ad impedit vitae adipisci?</p>
                    <br/>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus, alias?</p>
                    <ul className="list-unstyled">
                        <li className="d-flex align-items-start mb-1">
                            <i className="bi bi-check-lg text-primary fs-5 me-2"></i>
                            <span>Lorem ipsum dolor sit ametcon sectetur adipiscingelit.</span>
                        </li>
                        <li className="d-flex align-items-start mb-1">
                            <i className="bi bi-check-lg text-primary fs-5 me-2"></i>
                            <span>Lorem ipsum dolor sit ametcon sectetur adipiscingelit.</span>
                        </li>
                        <li className="d-flex align-items-start mb-1">
                            <i className="bi bi-check-lg text-primary fs-5 me-2"></i>
                            <span>Lorem ipsum dolor sit ametcon sectetur adipiscingelit.</span>
                        </li>
                        <li className="d-flex align-items-start mb-1">
                            <i className="bi bi-check-lg text-primary fs-5 me-2"></i>
                            <span>Lorem ipsum dolor sit ametcon sectetur adipiscingelit.</span>
                        </li>
                        <li className="d-flex align-items-start mb-1">
                            <i className="bi bi-check-lg text-primary fs-5 me-2"></i>
                            <span>Lorem ipsum dolor sit ametcon sectetur adipiscingelit.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
    </div>
  )
}

export default Content3