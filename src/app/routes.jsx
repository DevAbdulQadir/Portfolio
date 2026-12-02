import { useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import { Home } from "../pages/home";
import { Portfolio } from "../pages/portfolio";
import { ContactUs } from "../pages/contact";
import { About } from "../pages/about";
import { NotFound } from "../pages/notfound";
import { Socialicons } from "../components/socialicons";

// TransitionGroup passes in/onExited through props
function PageTransition({ location, ...props }) {
  const nodeRef = useRef(null);
  return (
    <CSSTransition
      {...props}
      nodeRef={nodeRef}
      timeout={400}
      classNames="page"
      unmountOnExit
    >
      <main ref={nodeRef}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </CSSTransition>
  );
}

function AppRoutes() {
  const location = useLocation();
  return (
    <div className="s_c">
      <TransitionGroup className="page-stack">
        <PageTransition key={location.pathname} location={location} />
      </TransitionGroup>
      <Socialicons />
    </div>
  );
}

export default AppRoutes;
