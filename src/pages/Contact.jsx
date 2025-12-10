import React from "react";

const Contact = () => {
  const handleFormSubmit = (formData) => {
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData)
  };
  return (
    <>
      <section className="section-contact">
        <h2 className="container-title">Contact Us</h2>
        <div className="contact-wrapper container">
          <form action={handleFormSubmit}>
            <input
              className="form-control"
              type="text"
              required
              autoComplete="false"
              placeholder="Enter your name"
              name="username"
            />

            <input
              type="email"
              required
              autoComplete="false"
              placeholder="email"
              name="email"
              className="form-control"
            />

            <textarea
              className="form-control"
              rows="10"
              placeholder="Enter Your Message"
              name="message"
              required
              autoComplete="false"
              id=""
            ></textarea>
            <button type="submit">Send</button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
