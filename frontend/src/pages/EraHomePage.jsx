import { useLayoutEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

import debutImg from "../assets/eras/debut.jpg";
import fearlessImg from "../assets/eras/fearless.jpg";
import speakNowImg from "../assets/eras/speak-now.jpg";
import redImg from "../assets/eras/red.jpg";
import nineteenImg from "../assets/eras/1989.jpg";
import reputationImg from "../assets/eras/reputation.jpg";
import loverImg from "../assets/eras/lover.jpg";
import folkloreImg from "../assets/eras/folklore.jpg";
import evermoreImg from "../assets/eras/evermore.jpg";
import midnightsImg from "../assets/eras/midnights.jpg";
import ttpdImg from "../assets/eras/ttpd.jpg";
import tloasgImg from "../assets/eras/tloasg.jpg";
import introBg from "../assets/intro/intro-bg.jpg";

const eras = [
  { name: "Taylor Swift", slug: "debut", img: debutImg, bg: `linear-gradient(135deg, #6DBE45 0%, #3FA34D 35%, #1F7A8C 65%, #F2C14E 100%)` },
  { name: "Fearless", slug: "fearless", img: fearlessImg, bg: `radial-gradient(circle at 50% 40%, rgba(255, 215, 120, 0.5), transparent 60%), linear-gradient(180deg, #EED68F 0%, #C89F2D 60%, #6E4A12 100%)` },
  { name: "Speak Now", slug: "speak-now", img: speakNowImg, bg: `radial-gradient(circle at 50% 50%, #8A4CC2 0%, transparent 60%), linear-gradient(180deg, #4A1F6D 0%, #2A103C 100%)` },
  { name: "Red", slug: "red", img: redImg, bg: `linear-gradient(180deg, #B9472E 0%, #D17C5B 50%, #6E4A3A 100%)` },
  { name: "1989", slug: "1989", img: nineteenImg, bg: `linear-gradient(135deg, #EAF4FB 0%, #BFDDF2 40%, #8FC5E8 70%, #6BAED6 100%)` },
  { name: "Reputation", slug: "reputation", img: reputationImg, bg: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.08), transparent 60%), linear-gradient(180deg, #D9D9D9 0%, #7A7A7A 50%, #111111 100%)` },
  { name: "Lover", slug: "lover", img: loverImg, bg: `radial-gradient(circle at 20% 30%, #FFB6D9 0%, transparent 50%), radial-gradient(circle at 80% 70%, #A6D8FF 0%, transparent 50%), linear-gradient(180deg, #FFC2E2 0%, #C7B6FF 50%, #FFE0A8 100%)` },
  { name: "Folklore", slug: "folklore", img: folkloreImg, bg: "#6E6E6E" },
  { name: "Evermore", slug: "evermore", img: evermoreImg, bg: `linear-gradient(180deg, #A69283 0%, #75260A 45%, #40140A 100%)` },
  { name: "Midnights", slug: "midnights", img: midnightsImg, bg: `radial-gradient(circle at 60% 30%, rgba(180, 200, 255, 0.08), transparent 60%), linear-gradient(180deg, #0E1A2B 0%, #1B2238 40%, #2A1F2F 70%, #111118 100%)` },
  { name: "TTPD", slug: "ttpd", img: ttpdImg, bg: `linear-gradient(180deg, #F2EFEA 0%, #D8D2C8 40%, #BEB6AA 70%, #8E8478 100%)` },
  { name: "The Life of a Showgirl", slug: "tloasg", img: tloasgImg, bg: `radial-gradient(circle at 50% 18%, rgba(255, 60, 0, 0.85) 0%, rgba(255, 60, 0, 0.6) 28%, rgba(255, 60, 0, 0.3) 60%, transparent 92%), #00F5C3` }
];

const EraHomePage = () => {
  const location = useLocation();
  const sectionRefs = useRef({});

  useLayoutEffect(() => {
    if (location.state?.fromEra) {
      const section = sectionRefs.current[location.state.fromEra];
      if (section) {
        section.scrollIntoView({ behavior: "auto" });
      }
    }
  }, [location]);

  return (
    <div className="snap-container text-white">
      <section className="snap-section h-screen flex items-center justify-center relative">
        <img src={introBg} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <h1 className="relative z-10 text-6xl font-bold tracking-widest">
          The Eras Collection
        </h1>
      </section>

      {eras.map((era) => (
        <section
          key={era.slug}
          ref={(el) => (sectionRefs.current[era.slug] = el)}
          className="snap-section h-screen flex flex-col items-center justify-center relative"
          style={{ background: era.bg }}
        >
          <img
            src={era.img}
            alt={era.name}
            className="absolute opacity-40 w-[500px] pointer-events-none"
          />

          <div className="relative z-10 text-center">
            <h2 className="text-5xl mb-10">{era.name}</h2>
            <Link
              to={`/era/${era.slug}`}
              state={{ fromEra: era.slug }}
            >
              <button className="px-8 py-3 border border-white hover:bg-white hover:text-black transition">
                View Products
              </button>
            </Link>
          </div>
        </section>
      ))}
    </div>
  );
};

export default EraHomePage;