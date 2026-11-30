"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import Image from "next/image";

const commitments = [
  { num: "01", text: "100% Custom Solutions", image: "/who/custom-solutions.webp" },
  { num: "02", text: "Creative Excellence", image: "/who/creative.webp" },
  { num: "03", text: "Result-Driven Strategy", image: "/who/result.webp" },
  { num: "04", text: "Long-Term Partnership", image: "/who/longterm.webp" },
  { num: "05", text: "Transparent Communication", image: "/who/communication.webp" },
  { num: "06", text: "Continuous Innovation", image: "/who/ci.webp" },
];

const HomeAboutSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Split text for cinematic heading reveal
    if (headingRef.current) {
      const split = new SplitType(headingRef.current, { types: "lines,words" });
      gsap.fromTo(
        split.words,
        { y: 60, opacity: 0, rotationX: -45 },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          duration: 1,
          stagger: 0.05,
          ease: "power4.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          }
        }
      );
    }

    // Paragraph reveals
    gsap.fromTo(
      ".about-paragraph",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-paragraph",
          start: "top 85%",
        }
      }
    );

    // Number counters
    const counters = gsap.utils.toArray<HTMLElement>(".stat-counter");
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-target") || "0", 10);
      gsap.fromTo(counter, { innerHTML: "0" }, {
        innerHTML: target.toString(),
        duration: 2,
        ease: "power3.out",
        snap: { innerHTML: 1 },
        scrollTrigger: {
          trigger: counter,
          start: "top 90%",
        }
      });
    });

    // Commitments list stagger
    gsap.fromTo(
      ".commitment-item",
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".commitments-list",
          start: "top 80%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative w-full bg-background py-32 md:py-48 text-foreground overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-12">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-12 lg:gap-16 items-start">
          
          {/* Left Area: Massive Typography & Text */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            <h2 
              ref={headingRef} 
              className="font-heading font-bold text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.1] uppercase tracking-tight text-foreground/90"
            >
              Who is <br />
              <span className="text-accent  font-medium">Design Hub</span> <br />
              Solutions?
            </h2>

            <div className="flex flex-col gap-8 max-w-xl">
              <p className="about-paragraph text-lg md:text-xl leading-relaxed text-muted-foreground/80 font-medium">
                We strive to provide 100% custom websites, high-performance mobile apps, and robust enterprise software. We are superbly creative and we honestly care for your product or services — which is rare in these times.
              </p>
              <p className="about-paragraph text-lg md:text-xl leading-relaxed text-muted-foreground/80 font-medium">
                Our personality is infectious throughout your brand. Our creativity always stands out from the rest in the right way. People will continually talk about your new catchy look.
              </p>
            </div>

            {/* Huge Stats */}
            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-8 sm:gap-6 sm:pt-12 md:gap-8">
              <div className="flex min-w-0 flex-col gap-2">
                <div className="whitespace-nowrap text-[clamp(1.75rem,8vw,3rem)] font-medium leading-none tracking-tight text-foreground md:text-7xl"><span className="stat-counter" data-target="6">6</span>+</div>
                <div className="text-[9px] font-bold uppercase leading-snug tracking-[0.12em] text-muted-foreground sm:text-[10px] md:text-xs md:tracking-[0.2em]">Years Experience</div>
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <div className="whitespace-nowrap text-[clamp(1.75rem,8vw,3rem)] font-medium leading-none tracking-tight text-foreground md:text-7xl"><span className="stat-counter" data-target="550">550</span>+</div>
                <div className="text-[9px] font-bold uppercase leading-snug tracking-[0.12em] text-muted-foreground sm:text-[10px] md:text-xs md:tracking-[0.2em]">Projects Delivered</div>
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <div className="whitespace-nowrap text-[clamp(1.75rem,8vw,3rem)] font-medium leading-none tracking-tight text-foreground md:text-7xl"><span className="stat-counter" data-target="100">100</span>%</div>
                <div className="text-[9px] font-bold uppercase leading-snug tracking-[0.12em] text-muted-foreground sm:text-[10px] md:text-xs md:tracking-[0.2em]">Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Area: Sleek Commitments List */}
          <div className="lg:col-span-5 lg:pl-10 lg:mt-32">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-12 flex items-center gap-4">
              <span className="h-px w-12 bg-accent/50" />
              Our Commitment
            </h3>
            
            <ul className="commitments-list flex flex-col w-full border-t border-border">
              {commitments.map((item, idx) => (
                <li
                  key={idx}
                  className="commitment-item group flex items-center gap-4 border-b border-border py-5 transition-colors hover:border-accent md:gap-8 md:py-8"
                >
                  <span className="text-sm font-medium text-muted-foreground/50 transition-colors group-hover:text-accent shrink-0">
                    {item.num}
                  </span>
                  
                  <div className="flex min-w-0 flex-1 items-center gap-3 md:flex-none md:gap-0">
                    <div className="h-12 w-16 flex-shrink-0 overflow-hidden rounded-lg opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-0 md:w-0 md:opacity-0 md:group-hover:mr-6 md:group-hover:h-[70px] md:group-hover:w-[120px] md:group-hover:opacity-100">
                      <Image 
                        src={item.image}
                        alt={item.text}
                        width={120}
                        height={70}
                        sizes="(max-width: 767px) 64px, 120px"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="min-w-0 text-base font-medium text-foreground/70 transition-colors group-hover:text-foreground sm:text-lg md:text-3xl">
                      {item.text}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default HomeAboutSection;
