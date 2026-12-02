import "./style.css";
import { Helmet } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { dataabout, meta, skills, services } from "../../contentoption";

export const About = () => {
  return (
    <Container className="About-header">
      <Helmet>
        <title>{`About | ${meta.title}`}</title>
        <meta name="description" content={meta.description} />
      </Helmet>
      <Row className="mb-5 mt-3 pt-md-3 animated-section">
        <Col lg="8">
          <h1 className="display-4 mb-4">About me</h1>
          <hr className="t_border my-4 ml-0 text-left" />
        </Col>
      </Row>
      <Row className="sec_sp animated-section">
        <Col lg="5">
          <h2 className="h3 color_sec py-4">{dataabout.title}</h2>
        </Col>
        <Col lg="7" className="d-flex align-items-center">
          <p className="about-text">{dataabout.aboutme}</p>
        </Col>
      </Row>

      <Row className="sec_sp animated-section">
        <Col lg="5">
          <h2 className="h3 color_sec py-4">Skills</h2>
        </Col>
        <Col lg="7">
          {skills.map(({ name, value }) => (
            <div key={name} className="skill-bar-wrap">
              <h3 className="progress-title">
                {name}
                <span className="progress-value">{value}%</span>
              </h3>
              <div className="progress" aria-hidden="true">
                <div
                  className="progress-bar"
                  style={{ width: `${value}%` }}
                ></div>
              </div>
            </div>
          ))}
        </Col>
      </Row>

      <Row className="sec_sp animated-section">
        <Col lg="5">
          <h2 className="h3 color_sec py-4">Services</h2>
        </Col>
        <Col lg="7">
          {services.map(({ title, description }) => (
            <div className="service_ py-4" key={title}>
              <h3 className="h5 service__title">{title}</h3>
              <p className="service_desc">{description}</p>
            </div>
          ))}
        </Col>
      </Row>
    </Container>
  );
};
