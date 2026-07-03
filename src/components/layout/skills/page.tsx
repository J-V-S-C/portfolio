import {
  Brain,
  Bug,
  Cloud,
  Code,
  Database,
  Monitor,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

export const Skills = () => {
  const sections = [
    {
      title: 'Frontend',
      icon: <Monitor size={32} className="hidden sm:block shrink-0" />,
      description: 'Building modern, responsive and maintainable user interfaces.',
      skills: [
        {
          icon: <Code size={24} className="hidden sm:block shrink-0" />,
          text: 'TypeScript, JavaScript, HTML & CSS',
        },
        {
          icon: <Code size={24} className="hidden sm:block shrink-0" />,
          text: 'React, Next.js',
        },
        {
          icon: <Code size={24} className="hidden sm:block shrink-0" />,
          text: 'Tailwind CSS, shadcn/ui',
        },
      ],
    },
    {
      title: 'Backend',
      icon: <Server size={32} className="hidden sm:block shrink-0" />,
      description: 'Designing scalable APIs and maintainable backend applications.',
      skills: [
        {
          icon: <Code size={24} className="hidden sm:block shrink-0" />,
          text: 'Node.js, NestJS, Go',
        },
        {
          icon: <Code size={24} className="hidden sm:block shrink-0" />,
          text: 'REST APIs, GraphQL',
        },
        {
          icon: <ShieldCheck size={24} className="hidden sm:block shrink-0" />,
          text: 'Authentication & Authorization (JWT)',
        },
      ],
    },
    {
      title: 'Database',
      icon: <Database size={32} className="hidden sm:block shrink-0" />,
      description: 'Modeling data and designing reliable persistence layers.',
      skills: [
        {
          icon: <Database size={24} className="hidden sm:block shrink-0" />,
          text: 'PostgreSQL, MySQL, MongoDB',
        },
        {
          icon: <Database size={24} className="hidden sm:block shrink-0" />,
          text: 'Prisma ORM, TypeORM',
        },
        {
          icon: <Database size={24} className="hidden sm:block shrink-0" />,
          text: 'Database Modeling',
        },
      ],
    },
    {
      title: 'Software Engineering',
      icon: <Brain size={32} className="hidden sm:block shrink-0" />,
      description: 'Applying engineering principles to build maintainable software.',
      skills: [
        {
          icon: <Workflow size={24} className="hidden sm:block shrink-0" />,
          text: 'Domain-Driven Design (DDD)',
        },
        {
          icon: <Workflow size={24} className="hidden sm:block shrink-0" />,
          text: 'Clean Architecture',
        },
        {
          icon: <Workflow size={24} className="hidden sm:block shrink-0" />,
          text: 'SOLID & Clean Code',
        },
      ],
    },
    {
      title: 'Testing & Quality',
      icon: <Bug size={32} className="hidden sm:block shrink-0" />,
      description: 'Improving reliability through testing and development practices.',
      skills: [
        {
          icon: <Bug size={24} className="hidden sm:block shrink-0" />,
          text: 'Unit & End-to-End Testing',
        },
        {
          icon: <Bug size={24} className="hidden sm:block shrink-0" />,
          text: 'Vitest, Jest',
        },
        {
          icon: <Code size={24} className="hidden sm:block shrink-0" />,
          text: 'Swagger & API Documentation',
        },
      ],
    },
    {
      title: 'DevOps & Cloud',
      icon: <Cloud size={32} className="hidden sm:block shrink-0" />,
      description: 'Automating development workflows and application deployment.',
      skills: [
        {
          icon: <Cloud size={24} className="hidden sm:block shrink-0" />,
          text: 'Docker',
        },
        {
          icon: <Cloud size={24} className="hidden sm:block shrink-0" />,
          text: 'AWS (EC2, S3, CloudFront)',
        },
        {
          icon: <Workflow size={24} className="hidden sm:block shrink-0" />,
          text: 'GitHub Actions (CI/CD)',
        },
      ],
    },
  ];

  return (
    <div className="mt-64 p-6 md:p-12 lg:px-48 text-textPrimary dark:text-textPrimary-dark">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-center">
        My Skills
      </h1>

      <hr className="my-4 h-[0.2rem] bg-border dark:bg-border-dark" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-12 p-4">
        {sections.map((section, index) => (
          <div
            key={index}
            className="flex h-full flex-col rounded-lg bg-background p-6 shadow-md dark:bg-background-dark"
          >
            <h2 className="flex items-center gap-3 text-3xl font-bold text-gray-900 dark:text-white">
              {section.icon}
              {section.title}
            </h2>

            <p className="mt-2 text-gray-600 dark:text-gray-300">
              {section.description}
            </p>

            <ul className="mt-4 flex-grow space-y-2">
              {section.skills.map((skill, skillIndex) => (
                <li
                  key={skillIndex}
                  className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                >
                  {skill.icon}
                  {skill.text}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
