export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-gray-800"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                I'm a Visionary Technical Lead with 11 years of experience in software development and a proven track record of building and leading high-performing teams. I combine deep expertise in mobile development and cloud technologies with a strong entrepreneurial spirit.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                As the Co-Founder of Cirkulo+, I've successfully launched a sustainability platform, secured funding from the UNDP, and leveraged AI to drive innovation in waste management. I'm also the Co-Founder of DeltaXync, an end-to-end software development agency.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                Adept at leading complex, large-scale projects, mentoring engineers, and fostering a culture of technical excellence and innovation. Seeking roles that combine technical leadership, strategic growth, and purpose-driven entrepreneurship.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-lg p-8">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Key Highlights
              </h3>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-center">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">✓</span>
                  11+ years of software development experience
                </li>
                <li className="flex items-center">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">✓</span>
                  Led teams of 10+ developers
                </li>
                <li className="flex items-center">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">✓</span>
                  UNDP Grand Winner - Ending Plastic Pollution Innovation Challenge 2021
                </li>
                <li className="flex items-center">
                  <span className="text-blue-600 dark:text-blue-400 mr-2">✓</span>
                  Co-Founder of Cirkulo+ and DeltaXync
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

