import "./style.css";
import { Helmet } from "react-helmet-async";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { dataportfolio, meta } from "../../contentoption";

export const Portfolio = () => {
  return (
    <Container fluid className="project-section">
      <Helmet>
        <title>{`Portfolio | ${meta.title}`}</title>
        <meta name="description" content={meta.description} />
      </Helmet>

      <Container fluid className="project-sectionA">
        <h1 className="project-heading">
          My Recent <strong className="purple">Projects</strong>
        </h1>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {dataportfolio.map(({ img, title, description, link }) => (
            <Col md={6} xl={4} className="project-card" key={title}>
              <Card className="project-card-view">
                <div className="project-image-wrapper">
                  <Card.Img
                    variant="top"
                    src={img}
                    alt={`${title} screenshot`}
                    className="project-image"
                    width={1080}
                    height={667}
                    loading="lazy"
                  />
                </div>
                <Card.Body>
                  <Card.Title as="h2" className="project-title">
                    {title}
                  </Card.Title>
                  <Card.Text className="project-description">
                    {description}
                  </Card.Text>
                  {link ? (
                    <Button
                      className="project-button"
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View Project: ${title}`}
                    >
                      View Project
                    </Button>
                  ) : (
                    <span className="project-unavailable">
                      No longer on Google Play
                    </span>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
};
