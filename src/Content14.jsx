import{ useState } from "react";

function Content14() {
    const[form,setform] = useState({
        name: "",
        email:"",
        phonenumber:"",
        message: "",
       });
    const handlechange =(e)=>{
        const{ name,value} = e.target;
        setform({
            ...form,[name]:value
        })
    }
    const handlesubmit =(e)=>{
        e.preventDefault();
        console.log(form);
    };
    return (
        <div>
            <section className="contact-section">
                <div className="container">
                    <div className="text-center">
                        <h2 className="text-light text-center mt-4">Get in touch</h2>
                        <p className="text-secondary w-50 wd-lg-70 mx-auto mt-3 mb-4">Lorem ipsum dolor sit amet consectetur
                            adipisicing elit.
                            Corporis itaque quod dicta. Expedita, nostrum officia pariatur necessitatibus sint in magni!</p>
                    </div>
                    <form onSubmit={handlesubmit}>
                        <div className="row justify-content-center">
                            <div className="col-md-5">
                                <input type="text" name="name" value={form.name} onChange={handlechange} className="form-control customs-input " placeholder="Full Name*" />
                                <input type="email" name="email" value={form.email} onChange={handlechange}className="form-control customs-input mt-4 mb-4" placeholder="Email Address*" />
                                <input type="tel" name="phonenumber" value={form.phonenumber} onChange={handlechange}className="form-control customs-input"  maxLength={10} inputMode="numeric" placeholder="Phone Number*" />
                            </div>
                            <div className="col-md-5 pt-md pt-3 pt-lg-0">
                                <textarea rows="7" name="message" value={form.message} onChange={handlechange}className="form-control customs-input" placeholder="Your Message..."></textarea>
                            </div>
                        </div>
                        <div className="text-center mt-5">
                            <button type="submit" className="btn btn-primary px-5 py-2">
                                SEND MESSAGE
                            </button>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    )
}

export default Content14;