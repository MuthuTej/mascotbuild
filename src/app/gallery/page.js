// "use client"
import DecryptedText from '@/animations/DecryptText'
import DomeGallery from '@/animations/ScrollGallery'
import React from 'react'

const page = () => {
    return (
        <div style={{ width: '100%', height: '85vh' }}>
            <div className='text-center'>
                <DecryptedText
                    text="Gallery"
                    animateOn="both"
                    revealDirection="center"
                    className="text-6xl font-bold"
                    encryptSize="text-6xl"
                />
            </div>
            <DomeGallery />
        </div>
    )
}

export default page
// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function ScrollLockAnimation() {
//   const sectionRef = useRef(null);
//   const textRef = useRef(null);

//   useEffect(() => {
//     const section = sectionRef.current;
//     const text = textRef.current;

//     // --- 1. Disable scroll manually before animation ---
//     const disableScroll = () => {
//       document.body.style.overflow = "hidden";
//     };

//     const enableScroll = () => {
//       document.body.style.overflow = "auto";
//     };

//     disableScroll();

//     // --- 2. Create GSAP timeline for intro animation ---
//     const tl = gsap.timeline({
//       onComplete: () => {
//         // --- 3. Enable scroll when animation completes ---
//         enableScroll();
//       },
//     });

//     tl.fromTo(
//       text,
//       { opacity: 0, y: 50 },
//       { opacity: 1, y: 0, duration: 2, ease: "power2.out" }
//     );

//     // --- 4. ScrollTrigger for pinning / sync animation ---
//     ScrollTrigger.create({
//       trigger: section,
//       start: "top top",
//       end: "+=100%",
//       pin: true, // Keeps section fixed during animation
//       scrub: false, // Animation is independent of scroll
//       onEnter: () => {
//         disableScroll();
//         tl.restart();
//       },
//       onLeave: () => {
//         enableScroll();
//       },
//     });

//     // Cleanup on unmount
//     return () => {
//       ScrollTrigger.killAll();
//       enableScroll();
//     };
//   }, []);

//   return (
//     <div>
//       <div style={{ height: "100vh", background: "#111", color: "#fff" }}>
//         <h1 style={{ paddingTop: "40vh", textAlign: "center" }}>
//           Scroll down to start animation
//         </h1>
//       </div>

//       <section
//         ref={sectionRef}
//         style={{
//           height: "100vh",
//           background: "#282c34",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           position: "relative",
//         }}
//       >
//         <h1 ref={textRef} style={{ fontSize: "3rem", opacity: 0 }}>
//           Welcome to the Animation 🎬
//         </h1>
//       </section>

//       <div style={{ height: "200vh", background: "#444", color: "#fff" }}>
//         <h2 style={{ padding: "40vh 0", textAlign: "center" }}>
//           Scroll is now released 🚀
//         </h2>
//       </div>
//     </div>
//   );
// }
