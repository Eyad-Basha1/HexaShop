import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="logo">
              <img src="/assets/images/white-logo.png" alt="hexashop" />
            </div>
            <ul>
              <li>
                <a href="#">
                  16501 Collins Ave, Sunny Isles Beach, FL 33160, United
                  States
                </a>
              </li>
              <li>
                <a href="mailto:hexashop@company.com">
                  hexashop@company.com
                </a>
              </li>
              <li>
                <a href="tel:0100200340">010-020-0340</a>
              </li>
            </ul>
          </div>
          <div className="col-lg-4">
            <h4>Shopping &amp; Categories</h4>
            <ul>
              <li>
                <Link href="/men">Men&apos;s Shopping</Link>
              </li>
              <li>
                <Link href="/women">Women&apos;s Shopping</Link>
              </li>
              <li>
                <Link href="/kids">Kid&apos;s Shopping</Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-4">
            <h4>Useful Links</h4>
            <ul>
              <li>
                <Link href="/">Homepage</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/contact">Help</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-4">
            <h4>Help &amp; Information</h4>
            <ul>
              <li>
                <Link href="/contact">Help</Link>
              </li>
              <li>
                <a href="#">FAQ&apos;s</a>
              </li>
              <li>
                <a href="#">Shipping</a>
              </li>
              <li>
                <a href="#">Tracking ID</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="under-footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <p>
                Copyright &copy; {new Date().getFullYear()} HexaShop Co., Ltd.
                All Rights Reserved.
              </p>
              <ul>
                <li>
                  <a href="#">
                    <i className="fa fa-facebook"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-twitter"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-linkedin"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-behance"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
