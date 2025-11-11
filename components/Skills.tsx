export default function Skills() {
  const skillCategories = [
    {
      title: 'Mobile Development',
      skills: ['Flutter', 'Kotlin', 'Dart', 'Java', 'Swift', 'Objective-C', 'KMM', 'Jetpack Compose'],
    },
    {
      title: 'Backend & Cloud',
      skills: ['Node.js', 'Express', 'Python', 'Flask', 'SpringBoot', 'AWS', 'GCP', 'Azure', 'Serverless'],
    },
    {
      title: 'Frontend & Tools',
      skills: ['Vue.js', 'JavaScript', 'TypeScript', 'Git', 'CI/CD', 'Jenkins', 'Docker', 'Firebase'],
    },
    {
      title: 'Databases',
      skills: ['MySQL', 'PostgreSQL', 'DynamoDB', 'RealmDB', 'Hive'],
    },
    {
      title: 'Fintech & Payments',
      skills: ['GCash', 'Maya', 'Stripe', 'PayPal', 'MPGS', 'BancNet', 'Instapay'],
    },
    {
      title: 'Leadership & Management',
      skills: ['Team Leadership', 'Agile', 'Project Management', 'Mentoring', 'Technical Architecture'],
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-gray-50 dark:bg-gray-900"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Skills & Technologies
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                  >
                    {skill}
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

