"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Dynamically import the Scene component (Canvas must be rendered only on client-side)
const Scene = dynamic(() => import("../components/Scene"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Setup scroll triggers for text content if needed
    // The main 3D camera scroll trigger is in Scene.js
  }, []);

  return (
    <main ref={containerRef}>
      {/* 3D Canvas Background */}
      <div className="canvas-container">
        <Scene />
      </div>

      {/* Scrollable Content for Narrative overlay */}
      <div className="scroll-content">
        <section className="story-section">
          {/* Section 1: Intro (mostly empty to let the tunnel be visible) */}
        </section>
        
        <section className="story-section">
          {/* Section 2: Moving through */}
        </section>
        
        <section className="story-section">
          {/* Section 3: Approaching Monitor */}
        </section>
        
        <section className="story-section">
          {/* Section 4: Transformation / Clipping */}
        </section>
      </div>
    </main>
  );
}
