import { useEffect, useState } from "react";
import { WiMoonAltWaningCrescent4 } from "react-icons/wi";

// index.html sets data-theme from the saved choice before React loads
const currentTheme = () =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

const Themetoggle = () => {
  const [theme, setTheme] = useState(currentTheme);
  const nextTheme = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // storage blocked: the theme still applies for this visit
    }
  }, [theme]);

  return (
    <button
      type="button"
      className="nav_ac"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} theme`}
    >
      <WiMoonAltWaningCrescent4 />
    </button>
  );
};

export default Themetoggle;
