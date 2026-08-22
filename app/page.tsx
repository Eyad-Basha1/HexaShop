import Link from "next/link";
import ProductGrid from "@/components/ProductGrid/ProductGrid";
import Subscribe from "@/components/Subscribe/Subscribe";
import { getProductsByCategory } from "@/data/products";

export default function HomePage() {
  const menProducts = getProductsByCategory("men").slice(0, 3);
  const womenProducts = getProductsByCategory("women").slice(0, 3);
  const kidsProducts = getProductsByCategory("kids").slice(0, 3);

  return (
    <>
      <div className="main-banner" id="top">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-6">
              <div className="left-content">
                <div className="thumb">
                  <div className="inner-content">
                    <h4>We Are Hexashop</h4>
                    <span>
                      Shop the latest trends for Men, Women &amp; Kids
                    </span>
                    <div className="main-border-button">
                      <Link href="/products">Shop Now!</Link>
                    </div>
                  </div>
                  <img
                    src="/assets/images/left-banner-image.jpg"
                    alt="Hexashop banner"
                  />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="right-content">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="right-first-image">
                      <div className="thumb">
                        <div className="inner-content">
                          <h4>Women</h4>
                          <span>Best Clothes For Women</span>
                        </div>
                        <div className="hover-content">
                          <div className="inner">
                            <h4>Women</h4>
                            <p>
                              Fresh drops for every season, hand-picked for
                              you.
                            </p>
                            <div className="main-border-button">
                              <Link href="/women">Discover More</Link>
                            </div>
                          </div>
                        </div>
                        <img
                          src="/assets/images/baner-right-image-01.jpg"
                          alt="Women's collection"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="right-first-image">
                      <div className="thumb">
                        <div className="inner-content">
                          <h4>Men</h4>
                          <span>Best Clothes For Men</span>
                        </div>
                        <div className="hover-content">
                          <div className="inner">
                            <h4>Men</h4>
                            <p>
                              Fresh drops for every season, hand-picked for
                              you.
                            </p>
                            <div className="main-border-button">
                              <Link href="/men">Discover More</Link>
                            </div>
                          </div>
                        </div>
                        <img
                          src="/assets/images/baner-right-image-02.jpg"
                          alt="Men's collection"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="right-first-image">
                      <div className="thumb">
                        <div className="inner-content">
                          <h4>Kids</h4>
                          <span>Best Clothes For Kids</span>
                        </div>
                        <div className="hover-content">
                          <div className="inner">
                            <h4>Kids</h4>
                            <p>
                              Fresh drops for every season, hand-picked for
                              you.
                            </p>
                            <div className="main-border-button">
                              <Link href="/kids">Discover More</Link>
                            </div>
                          </div>
                        </div>
                        <img
                          src="/assets/images/baner-right-image-03.jpg"
                          alt="Kids' collection"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="right-first-image">
                      <div className="thumb">
                        <div className="inner-content">
                          <h4>Accessories</h4>
                          <span>Best Trend Accessories</span>
                        </div>
                        <div className="hover-content">
                          <div className="inner">
                            <h4>Accessories</h4>
                            <p>
                              Fresh drops for every season, hand-picked for
                              you.
                            </p>
                            <div className="main-border-button">
                              <Link href="/products">Discover More</Link>
                            </div>
                          </div>
                        </div>
                        <img
                          src="/assets/images/baner-right-image-04.jpg"
                          alt="Accessories"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductGrid
        id="men"
        title="Men's Latest"
        subtitle="Curated picks from our freshest men's arrivals."
        products={menProducts}
      />
      <div
        className="container"
        style={{
          textAlign: "center",
          marginTop: "-40px",
          marginBottom: "60px",
        }}
      >
        <div className="main-border-button dark-button">
          <Link href="/men">View All Men&apos;s</Link>
        </div>
      </div>

      <ProductGrid
        id="women"
        title="Women's Latest"
        subtitle="Hand-picked styles from our newest women's collection."
        products={womenProducts}
      />
      <div
        className="container"
        style={{
          textAlign: "center",
          marginTop: "-40px",
          marginBottom: "60px",
        }}
      >
        <div className="main-border-button dark-button">
          <Link href="/women">View All Women&apos;s</Link>
        </div>
      </div>

      <ProductGrid
        id="kids"
        title="Kid's Latest"
        subtitle="Comfortable and fun picks for the little ones."
        products={kidsProducts}
      />
      <div
        className="container"
        style={{
          textAlign: "center",
          marginTop: "-40px",
          marginBottom: "60px",
        }}
      >
        <div className="main-border-button dark-button">
          <Link href="/kids">View All Kid&apos;s</Link>
        </div>
      </div>

      <section className="section" id="explore">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="left-content">
                <h2>Explore Our Products</h2>
                <span>
                  Our full collection of clothing and accessories, hand-picked
                  and ready to ship.
                </span>
                <div className="quote">
                  <i className="fa fa-quote-left"></i>
                  <p>
                    Reusable Header, Navbar and Footer components on every
                    page.
                  </p>
                </div>
                <p>
                  Browse Men&apos;s, Women&apos;s and Kid&apos;s collections,
                  each on its own route, or check out the full product
                  catalogue.
                </p>
                <div className="main-border-button">
                  <Link href="/products">Discover More</Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="right-content">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="leather">
                      <h4>Leather Bags</h4>
                      <span>Latest Collection</span>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="first-image">
                      <img
                        src="/assets/images/explore-image-01.jpg"
                        alt="Leather bags"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="second-image">
                      <img
                        src="/assets/images/explore-image-02.jpg"
                        alt="Product types"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="types">
                      <h4>Different Types</h4>
                      <span>Over 304 Products</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="social">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <h2>Social Media</h2>
                <span>
                  Follow us on social media for the latest updates and
                  exclusive offers.
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row images">
            {[
              { img: "instagram-01.jpg", label: "Fashion" },
              { img: "instagram-02.jpg", label: "New" },
              { img: "instagram-03.jpg", label: "Brand" },
              { img: "instagram-04.jpg", label: "Makeup" },
              { img: "instagram-05.jpg", label: "Leather" },
              { img: "instagram-06.jpg", label: "Bag" },
            ].map((social) => (
              <div className="col-2" key={social.img}>
                <div className="thumb">
                  <div className="icon">
                    <a href="http://instagram.com">
                      <h6>{social.label}</h6>
                      <i className="fa fa-instagram"></i>
                    </a>
                  </div>
                  <img
                    src={`/assets/images/${social.img}`}
                    alt={social.label}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Subscribe />
    </>
  );
}
