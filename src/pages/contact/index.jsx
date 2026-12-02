import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./style.css";
import { Helmet } from "react-helmet-async";
import { contactConfig, meta } from "../../contentoption";
import { Container, Row, Col, Alert } from "react-bootstrap";

const EMPTY_FORM = { name: "", email: "", message: "", website: "" };

export const ContactUs = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    // Honeypot: people never see this field, so only bots fill it in
    if (form.website) return;

    setLoading(true);
    setAlert(null);
    try {
      await emailjs.send(
        contactConfig.YOUR_SERVICE_ID,
        contactConfig.YOUR_TEMPLATE_ID,
        {
          from_name: form.email,
          user_name: form.name,
          to_name: contactConfig.YOUR_EMAIL,
          message: form.message,
        },
        { publicKey: contactConfig.YOUR_USER_ID }
      );
      setForm(EMPTY_FORM);
      setAlert({ variant: "success", text: "Thank you for your message!" });
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setAlert({
        variant: "danger",
        text: `Your message could not be sent. Please try again or email me at ${contactConfig.YOUR_EMAIL}.`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Container>
        <Helmet>
          <title>{`Contact | ${meta.title}`}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Contact Me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="5" className="mb-5">
            <h2 className="h3 color_sec py-4">Get in touch</h2>
            <address>
              <p>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${contactConfig.YOUR_EMAIL}`}>
                  {contactConfig.YOUR_EMAIL}
                </a>
              </p>
              {contactConfig.YOUR_FONE && (
                <p>
                  <strong>Phone:</strong>{" "}
                  <a href={`tel:${contactConfig.YOUR_FONE.replace(/\s/g, "")}`}>
                    {contactConfig.YOUR_FONE}
                  </a>
                </p>
              )}
            </address>
            <p>{contactConfig.description}</p>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <form onSubmit={handleSubmit} className="contact__form w-100">
              <Row>
                <Col lg="6" className="form-group">
                  <label className="visually-hidden" htmlFor="name">
                    Name
                  </label>
                  <input
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Name"
                    autoComplete="name"
                    value={form.name}
                    type="text"
                    required
                    onChange={handleChange}
                  />
                </Col>
                <Col lg="6" className="form-group">
                  <label className="visually-hidden" htmlFor="email">
                    Email
                  </label>
                  <input
                    className="form-control rounded-0"
                    id="email"
                    name="email"
                    placeholder="Email"
                    autoComplete="email"
                    type="email"
                    value={form.email}
                    required
                    onChange={handleChange}
                  />
                </Col>
              </Row>
              <label className="visually-hidden" htmlFor="message">
                Message
              </label>
              <textarea
                className="form-control rounded-0"
                id="message"
                name="message"
                placeholder="Message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
              <input
                className="d-none"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.website}
                onChange={handleChange}
              />
              <button
                className="btn ac_btn mb-4"
                type="submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send"}
              </button>
              {alert && (
                <Alert
                  variant={alert.variant}
                  className="rounded-0"
                  onClose={() => setAlert(null)}
                  dismissible
                >
                  {alert.text}
                </Alert>
              )}
            </form>
          </Col>
        </Row>
      </Container>
      {loading && <div className="loading-bar"></div>}
    </>
  );
};
