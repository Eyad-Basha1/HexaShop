import PageHeading from "@/components/PageHeading/PageHeading";
import Subscribe from "@/components/Subscribe/Subscribe";

export const metadata = {
  title: "Hexashop - About Us",
};

const team = [
  {
    name: "Ragnar Lodbrok",
    role: "Product Caretaker",
    img: "team-member-01.jpg",
  },
  {
    name: "Freydis Eriksdottir",
    role: "Lead Designer",
    img: "team-member-02.jpg",
  },
  {
    name: "Bjorn Ironside",
    role: "Store Manager",
    img: "team-member-03.jpg",
  },
];

const services = [
  { title: "Synther Vaporware", img: "service-01.jpg" },
  { title: "Locavore Squidward", img: "service-02.jpg" },
  { title: "Health Gothfam", img: "service-03.jpg" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeading
        title="About Our Company"
        subtitle="Learn more about our story and the team behind Hexashop"
        className="about-page-heading"
      />

      <div className="about-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="left-image">
                <img
                  src="/assets/images/about-left-image.jpg"
                  alt="About Hexashop"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="right-content">
                <h4>About Us &amp; Our Skills</h4>
                <span>
                  We rebuilt the HexaShop template with Next.js, keeping the
                  original look while making the codebase component-based and
                  route-driven.
                </span>
                <div className="quote">
                  <i className="fa fa-quote-left"></i>
                  <p>
                    Header, Navbar and Footer live in their own reusable
                    components and appear on every page.
                  </p>
                </div>
                <p>
                  Every category &mdash; Men&apos;s, Women&apos;s and
                  Kid&apos;s &mdash; has its own dedicated route, and product
                  data is centralised so pages stay easy to maintain and
                  extend.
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
      </div>

      <section className="our-team">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <h2>Our Amazing Team</h2>
                <span>Meet the people who make Hexashop great.</span>
              </div>
            </div>
            {team.map((member) => (
              <div className="col-lg-4" key={member.name}>
                <div className="team-item">
                  <div className="thumb">
                    <div className="hover-effect">
                      <div className="inner-content">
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
                    <img
                      src={`/assets/images/${member.img}`}
                      alt={member.name}
                    />
                  </div>
                  <div className="down-content">
                    <h4>{member.name}</h4>
                    <span>{member.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="our-services">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <h2>Our Services</h2>
                <span>
                  Fast shipping, easy returns and a support team that actually
                  answers &mdash; the essentials, done well.
                </span>
              </div>
            </div>
            {services.map((service) => (
              <div className="col-lg-4" key={service.title}>
                <div className="service-item">
                  <h4>{service.title}</h4>
                  <p>
                    Fast shipping, easy returns and a support team that
                    actually answers &mdash; the essentials, done well.
                  </p>
                  <img
                    src={`/assets/images/${service.img}`}
                    alt={service.title}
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
