import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ExternalLink } from 'lucide-react';
import podcast from '@/assets/podcast.jpeg'; 
import studio from '@/assets/studio.png';
import lawWebsite from '@/assets/lawWebsite.png';  
import AfterClass from '@/assets/AfterClass.png';  
import QuickGram from '@/assets/QuickGram.png';  
import Lastminprep from '@/assets/Lastminprep.png';  
import CareCall from '@/assets/Carecall.png'; 
import StudEarn from '@/assets/StudEarn.png'; 
import CaptionFlow from '@/assets/CaptionFlow.jpg'; 
import DocFlow from '@/assets/DocFlow.png'; 
import LocalAIVideoCaptionStudio from '@/assets/Local-AI-Video-Caption-Studio.jpg'; 
import Openreaders from '@/assets/Openreaders.png';


export function OtherPage() {
  const externalProjects = [
    {
      title: 'StudEarn',
      tagline: 'Earn while you learn',
      description:
        'Student-focused platform connecting young learners with earning opportunities, skill-building resources, and real-world experiences beyond academics.',
      statusBadge: 'Live · 60+ Active Users',
      statusType: 'live',
      highlights: ['Live in Production', '60+ Active Users', 'Real-World Opportunities'],
      image: StudEarn,
      url: 'https://www.studearning.tech/',
      featured: true,
    },
    {
      title: 'OpenReaders',
      tagline: 'A platform for open reading and story sharing',
      description:
        'OpenReaders is a community-driven platform to share stories, books, and discover new content across genres.',
      image: Openreaders,
      url: 'https://www.openreaders.me',
      featured: true,
    },
    {
      title: 'Law Students Hub',
      tagline: 'Website for law students OU Affiliated colleges',
      description:
        'A helpful platform for BALLB students in OU-affiliated colleges to explore their curriculum, download study materials, track semesters, and stay organized throughout their 5-year course.',
      image: lawWebsite,
      url: 'https://law-students-website.vercel.app/',
      featured: false,
    },
    {
      title: 'CaptionFlow',
      tagline: 'Voiceovers & captions to Reels/Shorts',
      description:
        'A creator-focused tool that converts voiceovers and SRT caption files into engaging short-form videos for Instagram Reels and YouTube Shorts. Designed with customizable captions, styling, previews, and streamlined video export for faster content creation.',
      image: CaptionFlow,
      url: 'https://github.com/kalyan-dasari/CaptionFlow',
      featured: false,
    },
    {
      title: 'DocFlow',
      tagline: 'Collaborative document editor',
      description:
        'A lightweight collaborative document editor inspired by Google Docs, featuring rich-text editing, autosave, role-based sharing, and secure backend authorization. Supports seamless .docx, .md, and .txt import/export for reliable document creation and collaboration.',
      image: DocFlow,
      url: 'https://dock-flow-seven.vercel.app/',
      featured: false,
    },
    {
      title: 'Local AI Video Caption Studio',
      tagline: 'Privacy-first on-device captions',
      description:
        'A privacy-first local application for generating, editing, styling, and exporting video captions using Faster-Whisper. Built with Tanglish support, it runs entirely on-device with no API keys, cloud services, or per-minute processing costs.',
      image: LocalAIVideoCaptionStudio,
      url: 'https://github.com/kalyan-dasari/Captions-Creator',
      featured: false,
    },
    {
      title: 'LastMinutePrep',
      tagline: 'AI-powered exam prep',
      description:
        'AI-powered exam preparation platform built to help students revise important topics, generate study plans, and prepare effectively when time is limited.',
      image: Lastminprep,
      url: 'https://last-minute-prep.vercel.app/',
      featured: false,
    },
    {
      title: 'CareCall',
      tagline: 'Voice-first medicine reminders',
      description:
        'Voice-first medicine reminder system designed for simple and accessible daily medication management with scheduled reminders and an easy-to-use interface.',
      image: CareCall,
      url: 'https://github.com/kalyan-dasari/CareCall-',
      featured: false,
    },
    {
      title: 'AfterClass',
      tagline: 'Community beyond the classroom',
      description:
        'Student community platform connecting engineering students through resources, opportunities, discussions, and peer-driven learning beyond the classroom.',
      statusBadge: 'Expanding · Idea to Development',
      statusType: 'expanding',
      highlights: ['Supports Student Initiatives', 'Idea → Development', 'Talent Discovery'],
      image:AfterClass,
      url: 'https://www.after-class.live/',
      featured: true,
    },
    {
      title: 'QuickGram',
      tagline: 'Rural-first quick commerce',
      description:
        'Rural-first quick-commerce platform bringing essential products closer to underserved communities through simple ordering and local delivery.',
      image: QuickGram,
      url: 'https://example.com',
      featured: false,
    },
    {
      title: 'BTech Hub',
      tagline: 'JNTUH student materials',
      description:
        'A resource hub for JNTUH students to access syllabi, notes, PDFs and more, with simple view and download support.',
      image: 'https://images.unsplash.com/photo-1627634771121-fa3db5779f60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3R8ZW58MXx8fHwxNzY4MTc1MTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      url: 'https://example.com',
      featured: false,
    },
    {
      title: 'UnMuteVoices',
      tagline: 'A text podcast channel for hidden voices',
      description:
        'A podcast-style text platform giving voice to people who struggle to express feelings and thoughts, sharing their experiences and stories.',
      image: podcast,
      url: 'https://www.linkedin.com/company/109281957/admin/dashboard/',
      featured: false,
    },
    {
      title: 'Life With Kalyan',
      tagline: 'YouTube channel for web design inspiration',
      description:
        'A curated collection of developer tools and resources to boost productivity and streamline your development workflow.',
      image: studio,
      url: 'https://www.youtube.com/@LifewithKalyan',
      featured: false,
    },
    {
      title: 'Blogger Page',
      tagline: 'English Local News — Karimnagar',
      description:
        'A blogging platform providing daily news updates in English about Karimnagar and surrounding areas, where most local news is otherwise available only in Telugu.',
      image: 'https://images.unsplash.com/photo-1627634771121-fa3db5779f60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3R8ZW58MXx8fHwxNzY4MTc1MTY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      url: 'https://example.com',
      featured: false,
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
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Other Projects
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-gray-600">
            External projects and collaborative works
          </p>
        </div>

        {/* Featured Project */}
        {externalProjects
          .filter((p) => p.featured)
          .map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 mb-12"
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative h-64 md:h-auto overflow-hidden">
                  <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2">
                    <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-full shadow-lg">
                      Featured
                    </span>
                    {project.statusBadge && (
                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-full shadow-lg backdrop-blur-md ${
                          project.statusType === 'live'
                            ? 'bg-emerald-500/95 text-white'
                            : 'bg-amber-500/95 text-white'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            project.statusType === 'live'
                              ? 'bg-white animate-pulse'
                              : 'bg-white'
                          }`}
                        />
                        {project.statusBadge}
                      </span>
                    )}
                  </div>
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h2>
                    <p className="text-lg text-gray-600 italic">{project.tagline}</p>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{project.description}</p>
                  {project.highlights && (
                    <div className="flex flex-wrap gap-2">
                      {project.highlights.map((item) => (
                        <span
                          key={item}
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            project.statusType === 'live'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                  <div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      <span className="font-semibold">Visit Website</span>
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {externalProjects
            .filter((p) => !p.featured)
            .map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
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
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 italic">{project.tagline}</p>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Button */}
                  <div className="pt-2">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:opacity-90 transition-opacity w-full justify-center"
                    >
                      <span className="text-sm font-medium">Visit Website</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
        </div>
      </motion.div>
    </div>
  );
}
