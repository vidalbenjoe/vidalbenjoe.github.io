export default function Projects() {
  const projects = [
    {
      title: 'Polaris RideCommand',
      description:
        'Led a team of 8 Android developers in building a large-scale automotive telematics platform. Managed end-to-end software development lifecycle, ensuring quality standards and project timelines.',
      technologies: ['Kotlin', 'Android', 'Clean Architecture', 'MVVM', 'AWS'],
      type: 'Enterprise Project',
    },
    {
      title: 'Bayad App & Omni Payment Platform',
      description:
        'Spearheaded development of OPP MPay integrated with Meralco Online - a full-service payment suite offering real-time payment methods including Bayad Wallet, Debit/Credit Cards, Maya, and GCash. Ensured PCI-DSS compliance.',
      technologies: ['Flutter', 'GCash API', 'Maya', 'MPGS', 'Stripe', 'PCI-DSS'],
      type: 'Fintech Platform',
    },
    {
      title: 'Cirkulo+',
      description:
        'Co-Founded a waste-traceability and Extended Producer Responsibility (EPR) compliance platform, leveraging AI-driven waste analytics for partner LGUs, schools, and malls. Secured funding as Grand Winner of UNDP: Ending Plastic Pollution Innovation Challenge 2021.',
      technologies: ['Flutter', 'AI/ML', 'Python', 'AWS', 'DynamoDB'],
      type: 'Sustainability Platform',
    },
    {
      title: 'TrashCash PH',
      description:
        'Created and launched a plastic-recovery rewards platform, incentivizing communities to participate in sustainable waste management. Featured on multiple national media outlets including GMA News, 24 Oras, and OneNews PH.',
      technologies: ['Flutter', 'Mobile App', 'Rewards System', 'Community Platform'],
      type: 'Sustainability Platform',
    },
    {
      title: 'ABS-CBN Big Data Analytics Library',
      description:
        'Developed and maintained a Big Data Analytics library for 46 digital properties including iWantTV and TFC. Tracked customer behavior to customize content based on online activities using ABS-CBN products.',
      technologies: ['Java', 'Android', 'Big Data', 'Analytics', 'Azure DevOps'],
      type: 'Media Analytics',
    },
    {
      title: 'Habbitzz App',
      description:
        'Maintained app features and functionality of the e-commerce app "Habbitzz". Wrote and implemented efficient code to enhance app performance, improved code and architectural patterns, and ensured all code meets quality standards.',
      technologies: ['iOS', 'Swift', 'Objective-C', 'E-Commerce'],
      type: 'E-Commerce App',
    },
    {
      title: 'NutriAsia Harana',
      description:
        'Developed a mobile application for NutriAsia, involved in complete project lifecycle from initial concept creation and design to deployment and ongoing support. Focused on creating reusable and testable code.',
      technologies: ['iOS', 'Android', 'Mobile Development'],
      type: 'Mobile App',
    },
    {
      title: 'Alét – Wine Online Store',
      description:
        'Developed an e-commerce mobile application for an online wine store. Involved in complete project lifecycle from concept to deployment, ensuring compatibility with latest operating system versions.',
      technologies: ['iOS', 'Android', 'E-Commerce', 'Mobile Development'],
      type: 'E-Commerce App',
    },
    {
      title: 'CareerMe by SEEK',
      description:
        'Developed a career management application for SEEK Australia. Engaged in high-level software development within Mobile and Web Applications space, implemented design concepts into functional web and mobile applications.',
      technologies: ['iOS', 'Web Development', 'Mobile App'],
      type: 'Career Platform',
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-white dark:bg-gray-800"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Featured Projects
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                {project.type && (
                  <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded text-xs font-medium">
                    {project.type}
                  </span>
                )}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

