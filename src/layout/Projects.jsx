import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import hotelImg from "../assets/img/hotelDashboard.png";
import jobImg from "../assets/img/jobDashboard.png";
import ikeaImg from "../assets/img/ikeadashboard.png";

const projects = [
  {
    id: 1,
    title: "Hotel Performance Dashboard",
    description:
      "Interactive Excel management report (Dec 2015 – Aug 2017) analyzing bookings, revenue, MoM/YoY indicators, cancellation rate (37%), lead times, and City vs. Resort Hotel performance using slicers.",
    image: hotelImg,
    technologies: ["Excel", "PivotTables", "Slicers", "KPI Reporting"],
    github: "https://github.com/yara-eldidi/hotelDashboard",
  },
  {
    id: 2,
    title: "Furniture Sales & Profit Dashboard",
    description:
      "US furniture sales analysis (2014–2017) highlighting $742K revenue, $18.5K profit, 2.49% profit margin, average shipping days, regional comparisons, sub-categories, and state-level distribution.",
    image: ikeaImg,
    technologies: ["Excel", "Data Cleaning", "Map Charts", "Sales Analytics"],
    github: "https://github.com/yara-eldidi/Ikea-Dashboard-EXCEL",
  },
  {
    id: 3,
    title: "Global Data & Tech Job Market Dashboard",
    description:
      "Exploratory Excel dashboard covering 32,672 job records and $57,466 average salary with MoM/YoY trends, role demand, country breakdowns, hiring platforms, and remote/benefits filters.",
    image: jobImg,
    technologies: ["Excel", "Trend Analysis", "Slicers", "Market Research"],
    github: "https://github.com/yara-eldidi/jobMarket-Dashboard",
  },
];

function ProjectsLayout() {
  const [expandedId, setExpandedId] = useState(null);
  const swiperRef = useRef(null);

  const toggleDescription = (id) => {
    const next = expandedId === id ? null : id;
    setExpandedId(next);

    // Pause autoplay while a description is open
    if (next) swiperRef.current?.autoplay.stop();
    else swiperRef.current?.autoplay.start();
  };

  return (
    <section id="projects" className="py-20 dark:bg-[#222637]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3e4a70] mb-4 dark:text-amber-100">
            My Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto dark:text-white">
            Here are some of my recent projects showcasing my skills in
            front-end development, design, and problem-solving.
          </p>
        </div>

        {/* Projects Grid */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          navigation={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12 mySwiper"
        >
          {projects.map((project, index) => {
            const isExpanded = expandedId === project.id;

            return (
              <SwiperSlide key={project.id} className="!h-auto">
                <article
                  className="group flex flex-col h-full bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 dark:bg-[#373a4d] dark:border-2 dark:border-cyan-900"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  {/* Project Image */}
                  <div className="relative h-56 shrink-0 overflow-hidden bg-gray-200">
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/400x300/3e4a70/ffffff?text=Project+Image";
                      }}
                    />

                    {/* GitHub overlay (desktop) */}
                    <div className="hidden lg:flex absolute inset-0 bg-[#3e4a70] bg-opacity-90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 items-center justify-center">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="p-3 bg-white text-[#3e4a70] rounded-lg hover:bg-amber-400 hover:text-white transition-colors duration-300"
                      >
                        <i className="fab fa-github text-xl"></i>
                      </a>
                    </div>

                    {/* GitHub button (mobile/tablet) */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="lg:hidden absolute bottom-3 right-3 p-2 bg-white text-[#3e4a70] rounded-lg hover:bg-amber-400 hover:text-white transition-colors duration-300 shadow-lg"
                    >
                      <i className="fab fa-github text-xl"></i>
                    </a>
                  </div>

                  {/* Project Info */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-[#3e4a70] mb-3 group-hover:text-amber-500 transition-colors duration-300 dark:text-amber-100">
                      {project.title}
                    </h3>

                    <p
                      className={`text-gray-600 dark:text-white ${
                        isExpanded ? "" : "line-clamp-3"
                      }`}
                    >
                      {project.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleDescription(project.id)}
                      aria-expanded={isExpanded}
                      className="self-start mt-1 mb-4 text-sm font-semibold text-amber-500 hover:underline"
                    >
                      {isExpanded ? "Show less" : "Read more"}
                    </button>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-semibold bg-gray-100 text-[#3e4a70] rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* View More on GitHub */}
        <div className="text-center mt-16" data-aos="fade-up">
          <a
            href="https://github.com/yara-eldidi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#3e4a70] text-white font-semibold rounded-lg shadow-lg hover:bg-[#4a5987] transform hover:scale-105 transition-all duration-300"
          >
            <i className="fab fa-github text-xl"></i>
            View More on GitHub
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProjectsLayout;