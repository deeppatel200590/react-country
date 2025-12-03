export const Contact = () => {

    const handleFormSubmit = (e) => {
        alert("Form submitted!");
        console.log(e.entries());
        const forminputdata = Object.fromEntries(e.entries());
        console.log(forminputdata);
    }

    return(
        <>
        <section className="section-contact">
            <h2 className="container-title">Contact Us</h2>

        <div className="contact-wrapper container">
            <form action={handleFormSubmit}>
                <input
                    type="text"
                    required
                    placeholder="Enter your Name" 
                    name="username"
                ></input>
                <input
                    type="email"
                    required
                    placeholder="Enter your Email" 
                    name="email"
                ></input>
                <textarea
                    type="text"
                    required
                    placeholder="Enter your Message" 
                    name="message"
                ></textarea>

                <button type="submit" className="btn-submit">Submit</button>
            </form>
        </div>
        </section>
        </>
    )
};