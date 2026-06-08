import React from 'react'
import settings from "./assets/images/settings.png";
import folder from "./assets/images/folder.png";
import like from "./assets/images/like.png";

function Content1() {
  return (
    <div>
        <section className="py-5 px-3 ">
        <div className="container">
            <div className="row">
                <div className="col-md-12 pt-4 text-center justify-content-center">
                    <h1 className="pb-3">Amazing features</h1>
                    <p className="mx-auto w-50 w-md-75 w-lg-50 text-muted pb-5 pt-3">Lorem, ipsum dolor sit amet consectetur
                        adipisicing elit. In quod fugit veniam, voluptatem nisi ullam maxime id, saepe, minus
                        consequuntur molestias iure dicta suscipit explicabo!</p>
                </div>
                <div className="col-md-4 text-center justify-content-center pt-3">
                    <img src={settings} className="img-fluid pb-5 imagesctn1" alt=""/>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut quia repellendus iste, eos beatae cum
                        veniam nostrum sit impedit velit.</p>
                </div>
                <div className="col-md-4 text-center justify-content-center  pt-3">
                    <img src={folder} className="img-fluid pb-5 imagesctn1" alt=""/>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut impedit aliquam accusantium harum
                        fugit voluptates reiciendis dicta eveniet in doloremque!</p>
                </div>
                <div className="col-md-4 text-center justify-content-center pt-3">
                    <img src={like} className="img-fluid pb-5 imagesctn1" alt=""/>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam autem, rerum debitis odit veniam ad
                        alias exercitationem nisi ratione commodi.</p>
                </div>
            </div>
        </div>
    </section>
    </div>
  )
}

export default Content1