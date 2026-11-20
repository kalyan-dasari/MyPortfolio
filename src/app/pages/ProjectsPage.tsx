import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  ExternalLink,
  Github,
  QrCode,
  ScanFace,
  ShieldAlert,
  Calendar,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Rocket,
  GitPullRequest,
  GitCommit,
} from 'lucide-react';
import Billreminder from '@/assets/Bill_reminder.png'; 
import College_portal from '@/assets/College_portal.png'; 
import ExpiCal from '@/assets/ExpiCal.png'; 
import Leave_Management from '@/assets/Leave_management.png'; 
import Spaceship from '@/assets/Spaceship.png'; // 
import social_media_card from '@/assets/social_media_card.png'; 
import URL_checker from '@/assets/URL_checker.png'; 
import Video_to_text from '@/assets/Video_to_text.png'; 

export function ProjectsPage() {
  const [showPersonal, setShowPersonal] = useState(false);

  const openSourceProjects = [
    {
      title: 'Vibha',
      tagline: 'Desktop AI Assistant',
      description:
        'A lightweight Windows AI assistant with a floating interface, instant screen capture, and support for multiple AI providers. Built with privacy-focused, bring-your-own-API-key functionality.',
      tags: ['Electron', 'React', 'TypeScript', 'AI Integration'],
      year: '2026',
      url: 'https://github.com/kalyan-dasari/Vibha',
    },
    {
      title: 'Ghost Feature Hunter',
      tagline: 'Code Verification Toolkit',
      description:
        'An open-source toolkit for AI coding agents that investigates whether application features are actually implemented and connected correctly across frontend, backend, APIs, databases, and tests.',
      tags: ['Python', 'AI Agent Skills', 'Code Analysis', 'Testing'],
      year: '2026',
      url: 'https://github.com/kalyan-dasari/ghost-feature-hunter',
    },
    {
      title: 'JobPilot AI',
      tagline: 'Job Discovery Platform',
      description:
        'An open-source job discovery and application assistant that collects opportunities from company career pages and public ATS platforms, matches them with candidate profiles, and helps track applications.',
      tags: ['Full Stack', 'Node.js', 'SQLite', 'Web Automation'],
      year: '2026',
      url: 'https://github.com/kalyan-dasari/ai-job-hunt',
    },
    {
      title: 'Shipment ETA AI',
      tagline: 'Predictive Analytics',
      description:
        'A machine learning system that predicts shipment arrival times, estimates delivery delays, and identifies operational risks across maritime supply chains through an interactive analytics dashboard.',
      tags: ['Python', 'Machine Learning', 'Scikit-learn', 'Streamlit'],
      year: '2026',
      url: 'https://github.com/kalyan-dasari/Shipment-ETA-AI',
    },
  ];

  const academicProjects = [
    {
      badge: '4th Year · Major Project',
      title: 'Smart Gate Pass Automation System',
      duration: 'Jan 2025 - Apr 2026',
      icon: QrCode,
      description:
        'Built a campus automation system that digitizes student gate pass approvals through a multi-level workflow (Mentor → HOD → security scan). Generates QR-based gate passes that security can verify in real time, reducing manual paperwork and preventing fake passes.',
      skills: ['Python', 'Flask', 'QR Codes', 'Automation'],
    },
    {
      badge: '3-2 · Minor Project',
      title: 'Cyberbullying Detection on Social Media (SGD-Based Model)',
      duration: 'Jan 2025 - Mar 2025',
      icon: ShieldAlert,
      description:
        'Developed an NLP-based machine learning model to detect abusive and cyberbullying content in social media posts. Used SGD, AdaBoost, SVM, and Multinomial Naive Bayes models for classification and achieved 93% accuracy on Twitter datasets.',
      skills: ['Python', 'NLP', 'SGD', 'SVM', 'Naive Bayes'],
    },
    {
      badge: '2-2 · Mini Project',
      title: 'Face-to-BMI Detection System',
      duration: 'Nov 2024 - Jan 2025',
      icon: ScanFace,
      description:
        'Built a deep learning system that predicts BMI from facial images using CNN and OpenCV. The application detects faces, extracts features, and estimates BMI without requiring manual height/weight measurements.',
      skills: ['Python', 'Deep Learning', 'CNN', 'OpenCV'],
    },
  ];

  const projects = [
    {
      title: 'Bill Reminder',
      description:
        'A local-first personal finance tool for tracking bill payments and reminders. Built with Flask and SQLite, featuring a clean dashboard UI.',
      image: Billreminder,
      tags: ['Flask', 'SQLite', 'Bootstrap'],
      github: 'https://github.com/kalyan-dasari/My-Bill-Reminder',
      demo: 'https://my-bill-reminder.onrender.com/',
    },
    {
      title: 'College Event Portal',
      description:
        'A centralized portal for managing college events and registrations. Students can view events and register; data can integrate with Sheets or databases.',
      image: College_portal,
      tags: ['Frontend', 'Event Management'],
      github: 'https://github.com/kalyan-dasari/college-portal',
      demo: 'https://kalyan-dasari.github.io/college-portal/homepage.html',
    },
    {
      title: 'Expenditure Calculator (ExpiCal)',
      description:
        'Tracks monthly expenses including offline spending, with graphs and averages. Helps users understand and manage their monthly budget.',
      image: ExpiCal,
      tags:  ['Flask', 'Charts', 'Finance'],
      github: 'https://github.com/kalyan-dasari/Expenditure-Calculator',
      demo: 'https://kalyan-dasari.github.io/Expenditure-Calculator/',
    },
    {
      title: 'Leave Management System',
      description:
        'A student leave submission system with email notifications and approval workflow for incharges. Supports online leave tracking.',
      image: Leave_Management,
      tags: ['Web App', 'Email Alerts', 'Frontend'],
      github: 'https://github.com/kalyan-dasari/leave-management',
      demo: 'https://leave-management-kclb.onrender.com/',
    },
    {
      title: 'Social Media Card',
      description:
        'A simple UI component displaying user profile, followers, and following stats. Built as a frontend UI experiment.',
      image: social_media_card,
      tags: ['Frontend', 'HTML/CSS'],
      github: 'https://github.com/kalyan-dasari/Social-media-card',
      demo: 'https://kalyan-dasari.github.io/Social-media-card/',
    },
    {
      title: 'Spaceship Shooter Game',
      description:
        'A 2D browser game where players control a spaceship, shoot asteroids, and navigate using keyboard controls.',
      image: Spaceship,
      tags: ['JavaScript', 'Game Dev', 'HTML/CSS'],
      github: 'https://github.com/kalyan-dasari/spaceship-game',
      demo: 'https://kalyan-dasari.github.io/spaceship-game/',
    },
    
    {
      title: 'Suspicious URL Checker',
      description:
        'Checks if a given URL is fake or suspicious by analyzing domains and patterns. Simple and fast client-side detection.',
      image: URL_checker,
      tags: ['JavaScript', 'Security', 'HTML/CSS'],
      github: 'https://github.com/kalyan-dasari/URL-Checker',
      demo: 'https://kalyan-dasari.github.io/URL-Checker/',
    },
    {
      title: 'Video to Text (Telugu)',
      description:
        'Converts video speech to Telugu text with a dual-window interface. Useful for extracting dialogue or content from videos.',
      image: Video_to_text,
      tags: ['Speech-to-Text', 'JavaScript', 'Frontend'],
      github: 'https://github.com/kalyan-dasari/video-To-text',
      demo: 'https://kalyan-dasari.github.io/video-To-text/',
    },
    {
      title: 'Chat Application',
      description:
        'Real-time messaging app with group chats, file sharing, and end-to-end encryption for secure communication.',
      image: 'https://images.unsplash.com/photo-1627634771121-fa3db5779f60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3R8ZW58MXx8fHwxNzY4MTc1MTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Socket.io', 'React', 'Node.js'],
      github: 'https://github.com',
      demo: 'https://example.com',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Projects</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-gray-600">
            Explore my portfolio of creative and technical projects
          </p>
        </div>

        {/* Open-Source & Recent Contributions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20"
        >
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold mb-3">
              <Github className="w-3.5 h-3.5" />
              Open Source & Community
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Open-Source & Recent Contributions
            </h2>
            <p className="mt-2 text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
              Beyond independent projects, I enjoy collaborating with early-stage startups and contributing to shared codebases. My experience includes taking ownership of features, participating in code reviews, improving existing implementations, supporting deployments, and working with teams to turn product ideas into reliable software.
            </p>
          </div>

          {/* GitHub Activity Highlight */}
          <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-800 mb-10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <GitCommit className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">
                    5,000+
                  </span>
                  <span className="text-lg sm:text-xl font-bold text-white">
                    GitHub Contributions
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-0.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  2026 · Year-to-date active open-source activity
                </p>
              </div>
            </div>

            <a
              href="https://github.com/kalyan-dasari"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold rounded-xl border border-white/15 transition-all hover:scale-105 active:scale-95 w-fit"
            >
              <Github className="w-4 h-4" />
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Recent GitHub Work Cards */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <h3 className="text-xl font-bold text-gray-900">Recent GitHub Work</h3>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                  2026
                </span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {openSourceProjects.map((repo) => (
                <div
                  key={repo.title}
                  className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gray-100 group-hover:bg-blue-50 text-gray-700 group-hover:text-blue-600 transition-colors flex items-center justify-center">
                        <Github className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-gray-500 bg-gray-50 px-2.5 py-0.5 rounded-full border border-gray-100">
                        {repo.year}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
                      {repo.title}
                    </h4>
                    <p className="text-xs font-semibold text-blue-600 mt-1">
                      {repo.tagline}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                      {repo.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {repo.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-gray-100 text-gray-700 text-[11px] rounded-md font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors group-hover:gap-2"
                    >
                      <span>View repository</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Building Beyond Individual Projects */}
            <div className="mt-8 bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-purple-50/70 border border-blue-100/80 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                <GitPullRequest className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-base font-bold text-gray-900 mb-1">
                  Building Beyond Individual Projects
                </h4>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Beyond independent projects, I enjoy collaborating with early-stage startups and contributing to shared codebases. My experience includes taking ownership of features, participating in code reviews, improving existing implementations, supporting deployments, and working with teams to turn product ideas into reliable software.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Academic Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Academic Projects</h2>
              <p className="mt-2 text-gray-600">
                Small projects built during my academic journey
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {academicProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + 0.1 * index }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-semibold">
                    {project.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 leading-snug">{project.title}</h3>
                <p className="mt-2 text-sm text-gray-500 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  {project.duration}
                </p>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Big Projects Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl px-8 py-12 sm:px-12 lg:px-16 shadow-xl">
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-20 -left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 backdrop-blur rounded-full text-white/90 text-sm font-semibold mb-4">
                  <Rocket className="w-4 h-4" />
                  Bigger Builds
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3">
                  Want to see what I can really do?
                </h2>
                <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                  Explore the Other section — a collection of full-scale platforms, live apps, and
                  collaborative projects that showcase the bigger side of my work.
                </p>
              </div>

              <Link
                to="/other"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-full font-semibold shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0"
              >
                View Big Projects
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Personal Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Personal Projects</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Quick, hands-on side experiments I built to learn new tools, technologies, and ideas at my own pace.
            </p>
          </div>

          {!showPersonal ? (
            <div className="flex justify-center">
              <button
                onClick={() => setShowPersonal(true)}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gray-900 text-white rounded-full font-semibold shadow-lg hover:bg-gray-800 hover:-translate-y-0.5 transition-all duration-300"
              >
                <ChevronDown className="w-5 h-5" />
                View All Personal Projects
              </button>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.05 * index }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                      <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-3 pt-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          <span className="text-sm font-medium">GitHub</span>
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:opacity-90 transition-opacity"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span className="text-sm font-medium">View</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-center mt-10">
                <button
                  onClick={() => setShowPersonal(false)}
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-gray-100 text-gray-700 rounded-full font-semibold hover:bg-gray-200 transition-colors"
                >
                  <ChevronUp className="w-5 h-5" />
                  Show Less
                </button>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}