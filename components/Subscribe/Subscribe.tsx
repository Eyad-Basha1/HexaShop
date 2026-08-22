"use client";

export default function Subscribe() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div className="subscribe">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="section-heading">
              <h2>By Subscribing To Our Newsletter You Can Get 30% Off</h2>
              <span>
                Details to details is what makes Hexashop different from the
                other themes.
              </span>
            </div>
            <form id="subscribe" onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-lg-5">
                  <fieldset>
                    <input
                      name="name"
                      type="text"
                      id="name"
                      placeholder="Your Name"
                      required
                    />
                  </fieldset>
                </div>
                <div className="col-lg-5">
                  <fieldset>
                    <input
                      name="email"
                      type="text"
                      pattern="[^ @]*@[^ @]*"
                      id="email"
                      placeholder="Your Email Address"
                      required
                    />
                  </fieldset>
                </div>
                <div className="col-lg-2">
                  <fieldset>
                    <button type="submit" id="form-submit">
                      <i className="fa fa-paper-plane"></i>
                    </button>
                  </fieldset>
                </div>
              </div>
            </form>
          </div>
          <div className="col-lg-4">
            <ul>
              <li>
                Store Location:<br />
                <span>Sunny Isles Beach, FL 33160, United States</span>
              </li>
              <li>
                Phone:<br />
                <span>010-020-0340</span>
              </li>
              <li>
                Office Location:<br />
                <span>North Miami Beach</span>
              </li>
            </ul>
          </div>
          <div className="col-lg-4">
            <ul>
              <li>
                Work Hours:<br />
                <span>07:30 AM - 9:30 PM Daily</span>
              </li>
              <li>
                Email:<br />
                <span>info@company.com</span>
              </li>
              <li>
                Social Media:<br />
                <span>
                  <a href="#">Facebook</a>,{" "}
                  <a href="#">Instagram</a>,{" "}
                  <a href="#">Behance</a>,{" "}
                  <a href="#">Linkedin</a>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
