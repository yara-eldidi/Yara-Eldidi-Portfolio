function AboutLayout() {
  const skills = [
    {
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      name: "Python",
      isImage: true,
    },
    {
      icon: "fas fa-database",
      name: "SQL & MySQL",
      color: "text-blue-600",
    },
    {
      icon: "fas fa-file-excel",
      name: "Microsoft Excel",
      color: "text-emerald-600",
    },
    {
      icon: "fas fa-chart-bar",
      name: "Power BI",
      color: "text-amber-500",
    },
    {
      icon: "fas fa-table",
      name: "Data Cleaning",
      color: "text-indigo-500",
    },
    {
      icon: "fas fa-project-diagram",
      name: "Data Modeling",
      color: "text-purple-600",
    },
    {
      icon: "fab fa-git-alt",
      name: "Git",
      color: "text-red-600",
    },
    {
      icon: "fab fa-github",
      name: "GitHub",
      color: "text-gray-800 dark:text-gray-200",
    },
    {
      icon: "fab fa-react",
      name: "React (Bonus)",
      color: "text-blue-400",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-[#292d40]">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* About Me */}
        <article data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3e4a70] mb-6 text-center md:text-left dark:text-amber-100">
            About Me
          </h2>
          <div className="text-gray-700 space-y-4 leading-relaxed dark:text-white">
            <p>
              I&apos;m Yara Eldidi — a Data Analyst and Electrical &amp;
              Communications Engineering graduate focused on turning raw,
              unstructured datasets into reliable insights and clear reporting.
            </p>
            <p>
              I work with Microsoft Excel, SQL, MySQL, Python (Pandas and
              NumPy), and Power BI to clean data, design relational schemas,
              track KPIs, and build interactive dashboards that support
              practical decisions.
            </p>
            <p>
              My earlier front-end background with React and modern UI tools
              gives me an extra edge when presenting data clearly and
              collaborating across technical teams.
            </p>
          </div>
        </article>

        {/* Skills */}
        <article data-aos="fade-up" data-aos-delay="200">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3e4a70] mb-6 text-center md:text-left dark:text-amber-100">
            Skills
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="flex flex-col items-center p-4 rounded-lg transition-all duration-300 hover:scale-105"
                data-aos="zoom-in"
                data-aos-delay={index * 50}
              >
                {skill.isImage ? (
                  <img
                    src={skill.icon}
                    alt={`${skill.name} Logo`}
                    className="w-12 h-12"
                  />
                ) : (
                  <i
                    className={`${skill.icon} text-5xl ${skill.color}`}
                    aria-hidden="true"
                  ></i>
                )}
                <h3 className="mt-3 text-base font-semibold text-gray-800 dark:text-white">
                  {skill.name}
                </h3>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default AboutLayout;