import { useEffect, useRef, useState } from "react";

const CLICKABLES =
  'a, button, select, textarea, label[for], .link, input:not([type="hidden"])';

// Only decorate the pointer where there is a real mouse and motion is welcome
const SUPPORTED_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Animated dots that follow the mouse. The native cursor stays visible.
 * Based on the cursor by Stephen Scaff (github.com/stephenscaff)
 */
function CursorCore({
  color = "220, 90, 90",
  outerAlpha = 0.3,
  innerSize = 8,
  outerSize = 8,
  outerScale = 6,
  innerScale = 0.6,
  trailingSpeed = 8,
}) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const target = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };
    let frame = null;

    const place = (node, { x, y }) => {
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
    };

    // Runs only until the trailing dot catches up with the mouse
    const animate = () => {
      trail.x += (target.x - trail.x) / trailingSpeed;
      trail.y += (target.y - trail.y) / trailingSpeed;
      place(outerRef.current, trail);
      const moving =
        Math.abs(target.x - trail.x) > 0.1 ||
        Math.abs(target.y - trail.y) > 0.1;
      frame = moving ? requestAnimationFrame(animate) : null;
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      place(innerRef.current, target);
      setIsVisible(true);
      if (frame === null) frame = requestAnimationFrame(animate);
    };
    const onOver = (e) => setIsHovering(Boolean(e.target.closest(CLICKABLES)));
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);
    const onLeave = () => setIsVisible(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [trailingSpeed]);

  const isActive = isHovering || isPressed;
  const boost = isHovering && isPressed ? 1.3 : 1;
  const dot = (size, scale) => ({
    zIndex: 999,
    position: "fixed",
    borderRadius: "50%",
    pointerEvents: "none",
    width: size,
    height: size,
    opacity: isVisible ? 1 : 0,
    transform: `translate(-50%, -50%) scale(${isActive ? scale * boost : 1})`,
    transition: "opacity 0.15s ease-in-out, transform 0.2s ease-in-out",
  });

  return (
    <>
      <div
        ref={outerRef}
        style={{
          ...dot(outerSize, outerScale),
          backgroundColor: `rgba(${color}, ${outerAlpha})`,
        }}
      />
      <div
        ref={innerRef}
        style={{
          ...dot(innerSize, innerScale),
          backgroundColor: `rgb(${color})`,
        }}
      />
    </>
  );
}

function AnimatedCursor(props) {
  const [isSupported, setIsSupported] = useState(
    () => window.matchMedia(SUPPORTED_QUERY).matches
  );

  useEffect(() => {
    const query = window.matchMedia(SUPPORTED_QUERY);
    const onChange = (e) => setIsSupported(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return isSupported ? <CursorCore {...props} /> : null;
}

export default AnimatedCursor;
