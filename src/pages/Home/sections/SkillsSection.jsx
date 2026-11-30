import SectionHeading from '../../../components/ui/SectionHeading';
import { useAnimationHoverGuard } from '../../../hooks/useAnimationHoverGuard';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
// icons
import { 
  FaChartBar,
  FaChartLine,
  FaCode,
  FaCogs,
  FaDatabase,
  FaGithub,
  FaJava,
  FaProjectDiagram,
  FaPython,
  FaSearch,
  FaSitemap,
  FaTable,
  FaCalculator
} from 'react-icons/fa';
import { 
  SiCplusplus,
  SiMysql,
  SiPython,
  SiScikitlearn,
  SiStreamlit
} from 'react-icons/si';

const skillIcons = {
  "Microsoft Power BI": <FaChartBar className="text-[#F2C811] w-full h-full" />,
  "DAX": <FaChartLine className="text-[#F2C811] w-full h-full" />,
  "Power Query": <FaCogs className="text-[#68A7A9] w-full h-full" />,
  "Data Modeling": <FaProjectDiagram className="text-[#A855F7] w-full h-full" />,
  "Microsoft Excel": <FaTable className="text-[#217346] w-full h-full" />,
  "Pivot Tables & Slicers": <FaTable className="text-[#107C41] w-full h-full" />,
  "Exploratory Data Analysis (EDA)": <FaSearch className="text-[#38BDF8] w-full h-full" />,
  "KPI Definition": <FaChartLine className="text-[#22C55E] w-full h-full" />,
  "KPI Design": <FaChartLine className="text-[#22C55E] w-full h-full" />,

  "SQL Server (T-SQL)": <FaDatabase className="text-[#CC2927] w-full h-full" />,
  "Stored Procedures & Views": <FaDatabase className="text-[#EF4444] w-full h-full" />,
  "Oracle SQL": <FaDatabase className="text-[#F80000] w-full h-full" />,
  "MySQL": <SiMysql className="text-[#4479A1] w-full h-full" />,
  "Star Schema Modeling": <FaSitemap className="text-[#8B5CF6] w-full h-full" />,
  "Foundational ETL (Bronze/Silver/Gold)": <FaCogs className="text-[#D97706] w-full h-full" />,
  "ETL & Layered Schema (Bronze/Silver/Gold)": <FaCogs className="text-[#D97706] w-full h-full" />,
  "ERD Design": <FaProjectDiagram className="text-[#0EA5E9] w-full h-full" />,

  "Python": <SiPython className="text-[#3776AB] w-full h-full" />,
  "Pandas & NumPy": <FaPython className="text-[#150458] w-full h-full" />,
  "Scikit-Learn": <SiScikitlearn className="text-[#F7931E] w-full h-full" />,
  "Streamlit": <SiStreamlit className="text-[#FF4B4B] w-full h-full" />,
  "Statistical Imputation": <FaCalculator className="text-[#14B8A6] w-full h-full" />,
  "C++": <SiCplusplus className="text-[#00599C] w-full h-full" />,
  "Java": <FaJava className="text-[#F89820] w-full h-full" />,
  "Git & GitHub": <FaGithub className="text-[#F05032] w-full h-full" />,
};

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection({ skills }) {
  const containerRef = useRef(null);

  useAnimationHoverGuard(containerRef, {
    start: "top 40%",
    end: "top 0%",
  });
  
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 1024px)",
      isMobile: "(max-width: 1023px)",
    }, (context) => {
      const { isDesktop } = context.conditions;
      const items = gsap.utils.toArray('.skill-item');

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 40%',
          end: 'top 0%',
          scrub: 1,
        }
      });

      if (isDesktop) {
        scrollTl
        .from(".mid", { 
          y: 24,
          x:24, 
          opacity:0.35,
          clearProps: "transform,opacity,scale"
        })
        .from(".first", {
          y: "-70%",
          opacity:0,
          clearProps: "transform,opacity,scale"
        })
        .from(".last", {
          x: "-70%",
          opacity:0,
          clearProps: "transform,opacity,scale"
        }, "<")
      }

      items.forEach((item, index) => {
        if (isDesktop) {
          gsap.to(item, {
            x: (index % 2 === 0 ? 1 : -1) * 4,
            y: (index % 3 === 0 ? -1 : 1) * 5,
            rotation: (index % 2 === 0 ? 2 : -2),
            duration: 4.5 + (index % 3) * 0.6,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: index * 0.05,
          });
        } else {
          gsap.to(item, {
            y: index % 2 === 0 ? -4 : 4,
            rotation: (index % 2 === 0 ? 2 : -2),
            duration: 4 + (index % 2) * 0.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: index * 0.05,
          });
        }
      });
    });

    return () => mm.revert();
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="skills" className="scroll-mt-10 bg-bg-secondary/40 backdrop-blur-md py-15">
      <div className="container mx-auto px-4">
        <SectionHeading title={skills?.title} subtitle={skills?.subtitle} />

        <div dir="ltr" className="grid gap-10 xl:grid-cols-2 xl:rotate-z-45 xl:scale-70 mt-10 xl:-mb-65">
          {skills?.categories.map((el, index) => (
            <div
              key={index}
              className={`
                bg-primary/2 hover:bg-primary/20 backdrop-blur-md
                border border-text-light/40 hover:border-text-light/70 rounded-4xl
                xl:aspect-square p-6 shadow-lg hover:shadow-primary/20
                transition-[background-color,border-color,box-shadow,scale] duration-500 duration-500 hover:scale-105
                flex justify-center items-center relative
                ${index === 2 ? "first z-1" : index === 0 ? "mid z-3" : "last z-2"}
              `}
            >
              <div className="flex flex-col items-center gap-6 xl:-rotate-z-45 w-full">
                <h3
                  className={`
                    text-md md:text-lg font-semibold text-primary text-center
                  `}>
                  {el.name}
                </h3>
                
                <div className="flex flex-wrap items-center justify-center gap-6 max-w-sm">
                  {el.items.map((skill, i) => (
                    <div
                      key={i}
                      className="skill-item flex flex-col justify-center items-center gap-2 p-2 rounded-xl cursor-default will-change-transform transform-gpu"
                    >
                      <span className="w-10 h-10 lg:w-14 lg:h-14 flex items-center justify-center">
                        {skillIcons[skill] || <FaCode className="text-[#818CF8] w-full h-full" />}
                      </span>
                      <span className="text-xs font-medium text-text-muted text-center whitespace-nowrap">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
