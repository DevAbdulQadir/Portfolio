import "./style.css";
import { Helmet } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import { introdata, meta } from "../../contentoption";
import { Link } from "react-router-dom";
import UnityIcon from "../../assets/Logo/Unity.png";
import BlenderIcon from "../../assets/Logo/Blender.png";
import ChatgptIcon from "../../assets/Logo/Chatgpt.png";
import GithubIcon from "../../assets/Logo/Github.png";
import HtmlIcon from "../../assets/Logo/Html.png";
import OfficeIcon from "../../assets/Logo/Office.png";
import PhotoIcon from "../../assets/Logo/Photoshop.png";
import PythonIcon from "../../assets/Logo/Python.png";
import VSIcon from "../../assets/Logo/VScode.png";
import WebglIcon from "../../assets/Logo/Webgl.png";

const TOOLS = [
  { name: "Unity", icon: UnityIcon },
  { name: "Blender", icon: BlenderIcon },
  { name: "Photoshop", icon: PhotoIcon },
  { name: "WebGL", icon: WebglIcon },
  { name: "Microsoft Office", icon: OfficeIcon },
  { name: "Visual Studio", icon: VSIcon },
  { name: "Python", icon: PythonIcon },
  { name: "HTML5", icon: HtmlIcon },
  { name: "ChatGPT", icon: ChatgptIcon },
  { name: "GitHub", icon: GithubIcon },
];

const PHRASES = Object.values(introdata.animated);

const Rings = () => (
  <>
    <span className="ring one"></span>
    <span className="ring two"></span>
    <span className="ring three"></span>
  </>
);

export const Home = () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  return (
    <section id="home" className="home">
      <Helmet>
        <title>{`${meta.title} | Game Developer`}</title>
        <meta name="description" content={meta.description} />
      </Helmet>
      <div className="intro_sec d-block d-lg-flex align-items-center ">
        <div
          className="h_bg-image order-1 order-lg-2 h-100"
          role="img"
          aria-label="Portrait of Abdul Qadir"
          style={{ backgroundImage: `url("${introdata.your_img_url}")` }}
        ></div>
        <div className="text order-2 order-lg-1 h-100 d-lg-flex justify-content-center">
          <div className="align-self-center ">
            <div className="intro mx-auto">
              <h1 className="intro__name">{introdata.title}</h1>
              <div className="intro__phrase">
                {reduceMotion ? (
                  PHRASES[0]
                ) : (
                  <Typewriter
                    options={{
                      strings: PHRASES,
                      autoStart: true,
                      loop: true,
                      deleteSpeed: 10,
                    }}
                  />
                )}
              </div>
              <p>{introdata.description}</p>
              <div className="intro_btn-action pb-5">
                <Link to="/portfolio" className="ac_btn btn btn_solid">
                  My Projects
                  <Rings />
                </Link>
                <Link to="/about" className="ac_btn btn btn_outline">
                  About Me
                  <Rings />
                </Link>
                <Link to="/contact" className="ac_btn btn btn_outline">
                  Contact Me
                  <Rings />
                </Link>
                <a
                  href={`${import.meta.env.BASE_URL}AbdulQadir_Cv.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ac_btn btn btn_outline"
                >
                  Download CV
                  <Rings />
                </a>
                <div className="mt-5 pt-4 text-center">
                  {TOOLS.map(({ name, icon }) => (
                    <img
                      key={name}
                      src={icon}
                      alt={name}
                      title={name}
                      className="tool-icon"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
