import { useRef, useEffect } from "react";
import title from "../public/title.png";
import video from "../public/videos/hero.mp4";
const Hero = () => {
  const videoRef = useRef(null);
  useEffect(() => {
    if (videoRef.current) videoRef.current.playRate = 2;
  }, [videoRef]);

  return (
    <section id="hero">
      <div>
        <h1>MacBook Pro</h1>
        <img src={title} alt="MacBook Pro title" />
      </div>
      <video ref={videoRef} src={video} autoPlay loop muted playInline />
      <button>Buy</button>
      <p>From $1,299.00 or $54.12/mo. for 24 mo.</p>
    </section>
  );
};

export default Hero;
