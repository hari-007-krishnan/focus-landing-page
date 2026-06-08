import React from 'react'
function Content4() {
  return (
    <div>
         <section className="background">
        <div className="container text-center py-5">
            <p className="text-light fs-5 mx-auto w-50 w-md-75 w-lg-50 pb-2 pt-3">Seen enough? We are currently in the
                closed beta.
                please enter your email to join the waiting list.
            </p>
            <div className="input-group mx-auto w-50 w-md-75 w-lg-50 pb-2 position-relative">
                <input type="text" className="form-control bg-transparent text-light rounded-start"
                    placeholder="enter your email..."/>
                <button type="button" className="btn text-light">
                    <span className="btn-text d-none d-md-inline">SUBSCRIBE</span>
                    <i className="bi bi-bell-fill btn-icon d-inline d-md-none"></i>
                </button>
            </div>
        </div>
    </section>
    </div>
  )
}

export default Content4