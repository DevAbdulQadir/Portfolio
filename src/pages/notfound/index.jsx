import { Container } from "react-bootstrap";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { meta } from "../../contentoption";

export const NotFound = () => (
  <Container className="text-center py-5">
    <Helmet>
      <title>{`Page not found | ${meta.title}`}</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <h1 className="display-4 mb-4">Page not found</h1>
    <p>The page you are looking for does not exist.</p>
    <Link to="/">Back to home</Link>
  </Container>
);
