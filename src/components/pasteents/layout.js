"use client";
import React, { useRef, useEffect, useMemo } from "react";
import { gsap } from "gsap";

const EventComponent = ({ layout = "left", content }) => {
  const bgImage = "/bg.jpg";
  const containerRef = useRef(null);
  const bitRefs = useRef([]);

  // Define bits dynamically based on layout
  const bits = useMemo(() => {
    if (layout === "left") {
      return [
        { src: "/outputs/bit1.png", width: 200, height: 150, position: { top: "0%", left: "0%" }, moveRange: 20, duration: 0.8, rotation: 0 },
        { src: "/outputs/bit9.png", width: 150, height: 150, position: { top: "55%", left: "8%" }, moveRange: 25, duration: 1, rotation: 0 },
        { src: "/outputs/bit3.png", width: 200, height: 200, position: { bottom: "0%", left: "0%" }, moveRange: 15, duration: 0.7, rotation: 180 },
        { src: "/outputs/bit8.png", width: 200, height: 200, position: { bottom: "0%", right: "0%" }, moveRange: 30, duration: 1.2, rotation: 90 },
      ];
    } else {
      return [
        { src: "/outputs/bit1.png", width: 200, height: 150, position: { top: "0%", right: "0%" }, moveRange: 20, duration: 0.8, rotation: 0 },
        { src: "/outputs/bit9.png", width: 150, height: 150, position: { top: "55%", right: "8%" }, moveRange: 25, duration: 1, rotation: 0 },
        { src: "/outputs/bit3.png", width: 200, height: 200, position: { bottom: "0%", left: "0%" }, moveRange: 15, duration: 0.7, rotation: 180 },
        { src: "/outputs/bit8.png", width: 200, height: 200, position: { bottom: "0%", right: "0%" }, moveRange: 30, duration: 1.2, rotation: 90 },
      ];
    }
  }, [layout]);

  // Animate bits with GSAP
  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    bitRefs.current.forEach((bit, i) => {
      if (!bit) return;

      const scaleFactor = isMobile ? 0.6 : 1;
      bit.style.width = `${bits[i].width * scaleFactor}px`;
      bit.style.height = `${bits[i].height * scaleFactor}px`;

      gsap.set(bit, {
        opacity: 0,
        scale: 0,
        x: `${(Math.random() - 0.5) * 100}px`,
        y: `${(Math.random() - 0.5) * 100}px`,
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            bitRefs.current.forEach((bit, i) => {
              if (!bit) return;

              gsap.to(bit, {
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
                rotation: bits[i].rotation,
                duration: 0.5 + i * 0.2,
                ease: "back.out(1.7)",
                onComplete: () => {
                  gsap.to(bit, {
                    x: `${(Math.random() - 0.5) * bits[i].moveRange}px`,
                    y: `${(Math.random() - 0.5) * bits[i].moveRange}px`,
                    duration: bits[i].duration,
                    repeat: -1,
                    yoyo: true,
                    ease: "power1.inOut",
                  });
                },
              });
            });

            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [bits]);

  // Text & Image positions
  const textPosition =
    layout === "left"
      ? { top: "5%", right: "5%", textAlign: "right" }
      : { top: "5%", left: "5%", textAlign: "left" };

  const imagePosition =
    layout === "left"
      ? { bottom: "5%", left: "20%" }
      : { bottom: "5%", right: "20%" };

  return (
    <div
      ref={containerRef}
      style={{
        width: "100vw",
        height: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        overflow: "hidden",
        color: "white",
      }}
    >
      {/* Title & Paragraph */}
      <div
        style={{
          position: "absolute",
          width: "90vw",
          maxWidth: "600px",
          height: "50vh",
          overflowY: "auto",
          padding: "1.5rem 2rem",
          borderRadius: "0.5rem",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          fontFamily: "'Georgia', 'Times New Roman', serif",
          zIndex: 2,
          color: "#1a1a1a",
          ...textPosition,
        }}
      >
        <h2
          style={{
            marginBottom: "0.8rem",
            fontSize: "2rem",
            fontWeight: "700",
            textTransform: "uppercase",
            letterSpacing: "1px",
            borderBottom: "2px solid #000",
            display: "inline-block",
            paddingBottom: "0.2rem",
          }}
        >
          {content?.title}
        </h2>
        <p
          style={{
            fontSize: "1.05rem",
            lineHeight: "1.8",
            textAlign: "justify",
            color: "#2a2a2a",
            textIndent: "2em",
          }}
        >
          {content?.paragraph}
        </p>
      </div>

      {/* Image */}
      {content?.image && (
        <img
        src={content.image}
        alt="content"
        style={{
          position: "absolute",
          borderRadius: "1rem",
          objectFit: "cover",
          transition: "all 0.3s ease",
          ...imagePosition,
          width: "50vw",
          maxWidth: "600px",
          aspectRatio: "3 / 2",
          bottom: "2%", // moved lower from 5% to 10%
        }}
        className="responsive-event-image"
      />
      )}

      {/* Bits */}
      {bits.map((bit, i) => (
        <img
          key={i}
          ref={(el) => (bitRefs.current[i] = el)}
          src={bit.src}
          alt={`bit-${i}`}
          style={{
            position: "absolute",
            pointerEvents: "none",
            zIndex: 1,
            transform: `rotate(${bit.rotation}deg)`,
            transformOrigin: "center center",
            ...bit.position,
          }}
        />
      ))}

      {/* Responsive CSS */}
      <style jsx>{`
        @media (max-width: 768px) {
          .responsive-event-image {
            width: 80vw !important;
            max-width: none !important;
            aspect-ratio: 1 / 1 !important;
            left: 50% !important;
            right: auto !important;
            bottom: 2% !important;
            transform: translateX(-50%);
            border-radius: 0.8rem;
          }
          div[style*='overflowY: auto'] {
            width: 90vw !important;
            height: auto !important;
            max-height: 50vh;
            padding: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default EventComponent;
