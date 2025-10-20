"use client";
import React, { useEffect, useRef, useState } from "react";
import HeroSprite from "@/components/Character/Character";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import EventComponent from "@/components/pasteents/layout";
import ScrollToExplore from "@/components/ScrolScreen";
gsap.registerPlugin(ScrollTrigger);

const spritesData = {
  idle: { sprite: "/idle.png", width: 171, height: 217, frameCount: 4, fps: 6, scale: 2.2 },
  speaking: { sprite: "/speaking.png", width: 171, height: 217, frameCount: 5, fps: 5, scale: 2.2 },
  right_walking: { sprite: "/walking.png", width: 96, height: 127, frameCount: 9, fps: 10, scale: 1.2 },
  left_walking: { sprite: "/leftwalk.png", width: 95, height: 127, frameCount: 8, fps: 10, scale: 1.2 },
};

const textPerTile = [
  "Tech Fiesta 2025: where Asymmetric Club turned caffeine into code, broke students into virtual millionaires, and chaos into innovation!",
  "Where students learned to hack legally, scare their Wi-Fi, and protect passwords stronger than relationships!",
  "Where we learned entrepreneurship means big ideas, bigger dreams, and unlimited free snacks for startup fuel!",
  "Where coffee was our weapon, bugs were the enemy, and victory smelled exactly like freshly compiled code!",
];

const titles = [
  "Tech Fiesta 2025 – The Flagship Event of Asymmetric Club",
  "Asymmetric x Knull Chennai",
  "Asymmetric at Freshworks",
  "Tech Wars 2025"
]

const paras = [
  "Tech Fiesta 2025, the flagship event of Asymmetric Club, was a grand celebration of innovation and technology. The event featured exciting workshops on ethical hacking, fintech, and automation, providing students with hands-on experience in real-world tech applications. Interactive technical games and money-related challenges like Tech Hunt and Code Sprint kept the participants engaged while testing their problem-solving skills. Organized entirely by Asymmetric Club members, the event showcased teamwork, creativity, and leadership. Tech Fiesta 2025 not only enhanced technical knowledge but also inspired students to explore technology as a tool for innovation, collaboration, and future opportunities.",
  "Asymmetric x Knull Chennai organized an electrifying event that introduced students to the basics of ethical hacking in a fun and interactive way. The session covered essential cybersecurity concepts like system vulnerabilities, password cracking, and network defense, giving participants hands-on experience in a safe, guided environment. Experts from Knull Chennai shared real-world insights, making complex hacking concepts easy to understand. The event aimed to spark curiosity and awareness about digital security while keeping the atmosphere lively and engaging. It was the perfect blend of learning, laughter, and tech geekery—turning beginners into budding ethical hackers in just one day!",
  "Asymmetric Club members attended the Freshworks Conference, an inspiring event focused on entrepreneurship, innovation, and startup culture. The experience offered deep insights into how successful founders think, build, and scale their ideas into thriving businesses. Students had the opportunity to interact with industry leaders, attend panel discussions, and learn about product development, marketing, and leadership from real-world entrepreneurs. The event ignited creative thinking and motivated participants to dream bigger, plan smarter, and take bold steps toward their own ventures. It was an unforgettable experience that blended learning, networking, and inspiration—all in one entrepreneurial adventure!",
  "Asymmetric Club hosted an exciting event called Tech Wars 2025, a friendly yet fierce competition where creativity and coding collided! Students formed teams to solve real-world tech challenges, build mini-projects, and showcase their problem-solving skills under time pressure. From debugging marathons to rapid prototype challenges, the event was packed with energy, teamwork, and plenty of laughter. Mentors guided participants, offering insights into efficient coding and innovation under stress. The atmosphere buzzed with enthusiasm as ideas turned into reality. Tech Wars 2025 not only tested technical skills but also built confidence, collaboration, and the thrill of friendly competition!"


]
const images = [
  "/images/img1.jpeg",
  "/images/img4.jpeg",
  "/images/img3.jpeg",
  "/images/img2.jpeg",

]

const lineCoords = {
  verticalStart: { yStart: "0%", yEnd: "56%" },
  horizontal: { xStart: "10%", xEnd: "90%", yPosition: "56%" },
  verticalEnd: { yStart: "56%", yEnd: "100%" },
};

const TileLine = ({ direction = "left" }) => {
  const verticalStartRef = useRef(null);
  const horizontalRef = useRef(null);
  const verticalEndRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(verticalStartRef.current, { height: "0%" }, { height: "56%", duration: 2, ease: "power1.inOut" })
      .fromTo(horizontalRef.current, { width: "0%" }, { width: "80%", duration: 2, ease: "power1.inOut" })
      .fromTo(verticalEndRef.current, { height: "0%" }, { height: "44%", duration: 2, ease: "power1.inOut" });
  }, [direction]);

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
      <div
        ref={verticalStartRef}
        style={{
          position: "absolute",
          left: direction === "left" ? "10%" : "90%",
          top: lineCoords.verticalStart.yStart,
          width: "4px",
          height: "0%",
          backgroundColor: "black",
        }}
      ></div>

      <div
        ref={horizontalRef}
        style={{
          position: "absolute",
          left: direction === "left" ? "10%" : "10%",
          top: lineCoords.horizontal.yPosition,
          width: "0%",
          height: "4px",
          backgroundColor: "black",
        }}
      ></div>

      <div
        ref={verticalEndRef}
        style={{
          position: "absolute",
          left: direction === "left" ? "90%" : "10%",
          top: lineCoords.verticalEnd.yStart,
          width: "4px",
          height: "0%",
          backgroundColor: "black",
        }}
      ></div>
    </div>
  );
};

const Page = () => {
  const [currentSprite, setCurrentSprite] = useState(spritesData.idle);
  const [showLeftSide, setShowLeftSide] = useState(true);

  const spriteRef = useRef(null);
  const scrollContainer = useRef(null);
  const scrollTilesContainer = useRef(null);
  const textBoxRef = useRef(null);

  useEffect(() => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollTop = 100;
    }

    const screenWidth = window.innerWidth;
    const moveX = screenWidth * 0.75;

    const scrollTl = gsap.timeline({ paused: true });
    const tilesCount = 4;

    scrollTl.to(scrollTilesContainer.current, { y: -100, duration: 0.5, ease: "power1.inOut" });

    for (let i = 0; i < tilesCount; i++) {
      scrollTl.to({}, {
        duration: 0.5,
        onStart: () => {
          setCurrentSprite(spritesData.speaking);
          showTextBox(textPerTile[i], i);
        },
      });

      scrollTl.to({}, { duration: 2 });

      scrollTl.to({}, { duration: 0.2, onStart: () => hideTextBox() });

      scrollTl.to(spriteRef.current, {
        x: i % 2 === 0 ? `+=${moveX}` : `-=${moveX}`,
        duration: 2,
        ease: "power1.inOut",
        onStart: () => setCurrentSprite(i % 2 === 0 ? spritesData.right_walking : spritesData.left_walking),
        onComplete: () => setCurrentSprite(spritesData.idle),
      });

      scrollTl.to(scrollTilesContainer.current, {
        y: `-${(i + 1) * window.innerHeight + 100}`,
        onStart: () => setCurrentSprite(i % 2 === 0 ? spritesData.left_walking : spritesData.right_walking), onComplete: () => setCurrentSprite(spritesData.idle),
        duration: 2,
        ease: "power1.inOut",
      });
    }

    const st = ScrollTrigger.create({
      trigger: scrollContainer.current,
      start: "top top",
      end: "+=" + tilesCount * window.innerHeight * 2,
      scrub: true,
      pin: true,
      onUpdate: (self) => {
        scrollTl.progress(self.progress);
        if (Math.abs(self.getVelocity()) < 10) setCurrentSprite(spritesData.idle);
      },
    });

    function showTextBox(text, tileIndex) {
      if (!textBoxRef.current) return;
      const box = textBoxRef.current;

      // Toggle side based on tile index
      const leftSide = tileIndex % 2 === 0;
      setShowLeftSide(leftSide);

      box.style.display = "block";
      box.innerHTML = "";
      box.style.opacity = 1;
      box.scrollTop = 0;

      const words = text.split(" ");
      let delay = 0;

      words.forEach((word) => {
        const span = document.createElement("span");
        span.textContent = word + " ";
        span.style.opacity = 0;
        box.appendChild(span);

        gsap.to(span, {
          opacity: 1,
          delay,
          duration: 0.25,
          onStart: () => {
            gsap.fromTo(box, { y: "-1px" }, { y: "0px", duration: 0.15, ease: "power1.inOut" });
          },
          onComplete: () => {
            const maxScroll = box.scrollHeight - box.clientHeight;
            const nextScroll = Math.min(box.scrollTop + 9, maxScroll);
            gsap.to(box, { scrollTop: nextScroll, duration: 0.2, ease: "power1.out" });
          },
        });

        delay += 0.3;
      });
    }

    function hideTextBox() {
      if (!textBoxRef.current) return;
      const box = textBoxRef.current;

      gsap.to(box, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          box.style.display = "none";
          box.innerHTML = "";
          box.style.opacity = 1;
        },
      });
    }

    return () => {
      st.kill();
      scrollTl.kill();
    };
  }, []);

  return (
    <div className="bg-black text-white relative">
      <section className="">
        {/* <h1 className="text-3xl font-bold">Scroll Down to Begin Journey</h1> */}
        <ScrollToExplore/>
      </section>

      <section ref={scrollContainer} className="relative h-[100vh] bg-black">
        <div
          ref={spriteRef}
          style={{
            position: "sticky",
            top: "50%",
            left: "10%",
            width: "100px",
            height: "100px",
            transform: "translateY(-60%)",
            zIndex: 10,
          }}
        >
          <HeroSprite sprites={[currentSprite]} active={true} />
          <div
            ref={textBoxRef}
            style={{
              position: "absolute",
              bottom: "130px",
              left: showLeftSide ? "10%" : "-90%",
              right: showLeftSide ? "-90%" : "10%",
              padding: "16px 20px",
              borderRadius: "16px",
              display: "none",
              color: "#fff",
              width: "150px",
              minHeight: "80px",
              maxHeight: "100px",
              overflowY: "auto",
              scrollBehavior: "smooth",
              fontSize: "0.95rem",
              textAlign: "center",
              zIndex: 20,
              background: "linear-gradient(145deg, rgba(60,60,60,0.95), rgba(25,25,25,0.95))",
              boxShadow: "inset 0 1px 2px rgba(255,255,255,0.1), 0 4px 15px rgba(0,0,0,0.4)",
              border: "1px solid rgba(255,255,255,0.1)",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              transition: "all 0.3s ease",
            }}
            className="no-scrollbar"
          ></div>
        </div>

        <div ref={scrollTilesContainer}>
          {["red", "blue", "green", "yellow"].map((color, idx) => (
            <div
              key={idx}
              className={`tile-section h-[100vh] flex items-center justify-center text-2xl relative`}
            >
              <EventComponent
                layout={idx % 2 === 0 ? "left" : "right"}
                content={{
                  title: titles[idx],
                  paragraph: paras[idx],
                  image: images[idx],
                }}
              />
              <TileLine direction={idx % 2 === 0 ? "left" : "right"} />
            </div>
          ))}
        </div>
      </section>

      <section className="h-screen flex items-center justify-center bg-black text-white">
        <h1>Scroll Released 🚀</h1>
      </section>
    </div>
  );
};

export default Page;
