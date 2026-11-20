import { motion } from 'motion/react';
import {
  Building2,
  Calendar,
  MapPin,
  Briefcase,
  Clock,
  Star,
  UserRound,
  CheckCircle2,
  Layers,
  GitPullRequest,
  Users,
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import studentAlumniLogo from '@/assets/StudentAlumni-logo.jpg';
import collegeLogo from '@/assets/college logo.jpg';
import springboardLogo from '@/assets/springboard-logo.avif';
import yarTechLogo from '@/assets/YarTech logo.jpg';

interface ExperienceSection {
  heading: string;
  icon?: any;
  items: string[];
}

interface Experience {
  role: string;
  company: string;
  logo?: string;
  type: string;
  duration: string;
  location: string;
  active?: boolean;
  featured?: boolean;
  summary: string;
  sections?: ExperienceSection[];
  skills: string[];
}

export function ExperiencePage() {
  const highlights = [
    { icon: Building2, value: '4', label: 'Companies' },
    { icon: Briefcase, value: '3', label: 'Internships' },
    { icon: UserRound, value: '5', label: 'Roles Held' },
    { icon: Clock, value: '2+', label: 'Years Active' },
  ];

  const experiences: Experience[] = [
    {
      role: 'Software Engineer',
      company: 'StudentAlumni.ai',
      logo: studentAlumniLogo,
      type: 'Previous',
      duration: 'Jul 2026 - Oct 2026',
      location: 'Hyderabad, Telangana',
      active: false,
      featured: true,
      summary:
        'Engineered core product features and backend systems across multiple products, owning end-to-end delivery from development to deployment workflows.',
      sections: [
        {
          heading: 'Product Engineering & Development',
          icon: Layers,
          items: [
            'Developed new product features and resolved production bugs.',
            'Worked across frontend, backend and API development.',
            'Refactored existing code and improved maintainability.',
          ],
        },
        {
          heading: 'Engineering Workflow & Deployment',
          icon: GitPullRequest,
          items: [
            'Reviewed pull requests and managed PR merging.',
            'Created development subdomains for testing changes before production releases.',
            'Handled deployment workflows and production updates.',
            'Worked on database optimization and performance improvements.',
          ],
        },
        {
          heading: 'Ownership & Team Collaboration',
          icon: Users,
          items: [
            'Took ownership of engineering responsibilities across two projects simultaneously.',
            'Interviewed prospective interns and evaluated technical capabilities.',
            'Scouted potential student developers at hackathons to support team expansion.',
          ],
        },
      ],
      skills: [
        'Python',
        'FastAPI',
        'Flask',
        'React.js',
        'JavaScript',
        'MySQL',
        'MongoDB',
        'Git',
        'GitHub',
      ],
    },
    {
      role: 'Software Development Intern',
      company: 'Student Alumni',
      logo: studentAlumniLogo,
      type: 'Internship',
      duration: 'May 2026 - Jul 2026',
      location: 'Hyderabad, Telangana',
      active: false,
      summary:
        'Supported full stack development across frontend and backend, assisted with APIs, database operations, version control, and testing.',
      skills: ['Python', 'FastAPI', 'Web Development', 'Git/GitHub'],
    },
    {
      role: 'Student Placement Coordinator',
      company: 'Malla Reddy College of Engineering (MRCE)',
      logo: collegeLogo,
      type: 'On-campus',
      duration: 'May 2025 - May 2026',
      location: 'Hyderabad, Telangana',
      active: false,
      summary:
        'Coordinated placement activities, organized campus drives, and supported students through the recruitment process.',
      skills: ['Communication', 'Event Coordination', 'Leadership'],
    },
    {
      role: 'Intern (AI/ML)',
      company: 'Infosys Springboard',
      logo: springboardLogo,
      type: 'Internship',
      duration: 'Nov 2025 - Jan 2026',
      location: 'Remote',
      active: false,
      summary:
        'Worked on AI/ML pipelines, case studies, and data processing with Python while gaining exposure to SDLC, testing, and cloud fundamentals.',
      skills: ['Python', 'Machine Learning', 'Streamlit', 'Data Processing', 'Cloud'],
    },
    {
      role: 'Web Developer',
      company: 'YAR TECH SERVICES',
      logo: yarTechLogo,
      type: 'Internship',
      duration: 'Dec 2024 - Feb 2025',
      location: 'Remote',
      active: false,
      summary:
        'Built and maintained responsive, user-friendly websites with a focus on front-end development.',
      skills: ['Website Building', 'Front-End Development', 'HTML/CSS'],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Experience</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-gray-600">
            My professional journey and industry experience
          </p>
        </div>

        {/* Career Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-3xl p-8 sm:p-10 mb-12 shadow-2xl"
        >
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-20 -left-10 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl"></div>

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="lg:max-w-xs">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur rounded-full text-sm font-semibold text-white mb-4">
                <Star className="w-4 h-4 text-yellow-300" />
                Career Highlights
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Building a career in tech
              </h2>
              <p className="mt-3 text-white/80 leading-relaxed">
                Full-stack developer with hands-on industry experience across startups, internships, and campus leadership.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
              {highlights.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + 0.08 * index }}
                  className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center border border-white/20"
                >
                  <stat.icon className="w-5 h-5 text-yellow-300 mx-auto mb-2" />
                  <p className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-white/80 mt-0.5">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {experiences.map((exp, index) => {
            const isFeatured = exp.featured;

            return (
              <motion.div
                key={`${exp.role}-${exp.company}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + 0.08 * index }}
                className={`bg-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col ${
                  isFeatured
                    ? 'md:col-span-2 border border-blue-100/80 shadow-xl'
                    : 'hover:-translate-y-1'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-xs">
                      {exp.logo ? (
                        <ImageWithFallback
                          src={exp.logo}
                          alt={exp.company}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                          {exp.company.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-gray-600 font-medium flex items-center gap-1.5 mt-1">
                        <Building2 className="w-3.5 h-3.5 text-blue-500" />
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${
                      isFeatured
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {exp.type}
                  </span>
                </div>

                {/* Meta */}
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-gray-500">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    {exp.duration}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {exp.location}
                  </p>
                </div>

                {/* Summary */}
                <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Detailed Sub-sections for Featured Experience */}
                {exp.sections && (
                  <div className="mt-6 pt-6 border-t border-gray-100 grid md:grid-cols-3 gap-5">
                    {exp.sections.map((sec) => {
                      const IconComponent = sec.icon || CheckCircle2;
                      return (
                        <div
                          key={sec.heading}
                          className="bg-gray-50/80 rounded-2xl p-5 border border-gray-100/90 flex flex-col"
                        >
                          <h4 className="text-sm font-bold text-gray-900 mb-3.5 flex items-center gap-2">
                            <span className="w-7 h-7 rounded-lg bg-blue-100/80 text-blue-600 flex items-center justify-center flex-shrink-0">
                              <IconComponent className="w-4 h-4" />
                            </span>
                            <span>{sec.heading}</span>
                          </h4>
                          <ul className="space-y-2.5 flex-1">
                            {sec.items.map((item, i) => (
                              <li
                                key={i}
                                className="text-xs sm:text-sm text-gray-600 leading-relaxed flex items-start gap-2"
                              >
                                <span className="text-blue-500 font-bold mt-0.5">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Skills */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  {isFeatured && (
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">
                      Technology Stack
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1 text-xs rounded-full font-medium ${
                          isFeatured
                            ? 'bg-blue-50 text-blue-700 border border-blue-100'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
