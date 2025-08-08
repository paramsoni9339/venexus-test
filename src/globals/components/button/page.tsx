export default function PrimaryButton() {
  return (
    <>
      <div className="col-md-12 text-center">
        <div className="loading">Loading</div>
        <div className="error-message"></div>
        <div className="sent-message">
          Your message has been sent. Thank you!
        </div>
        <button type="submit">Send Message</button>
      </div>
    </>
  );
}
