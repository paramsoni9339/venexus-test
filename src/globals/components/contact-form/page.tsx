export default function ContactForm() {
  return (
    <>
      <div className="col-lg-7">
        <form
          action="forms/contact.php"
          method="post"
          className="php-email-form"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          <div className="row gy-4">
            <div className="col-md-6">
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Your Name"
              />
            </div>

            <div className="col-md-6 ">
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Your Email"
              />
            </div>

            <div className="col-md-12">
              <input
                type="text"
                className="form-control"
                name="subject"
                placeholder="Subject"
              />
            </div>

            <div className="col-md-12">
              <textarea
                className="form-control"
                name="message"
                rows={6}
                placeholder="Message"
              ></textarea>
            </div>

            <div className="col-md-12 text-center">
              <div className="loading">Loading</div>
              <div className="error-message"></div>
              <div className="sent-message">
                Your message has been sent. Thank you!
              </div>
              <button type="submit">Send Message</button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
