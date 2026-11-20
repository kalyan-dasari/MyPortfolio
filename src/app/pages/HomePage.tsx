import { useState } from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import formalPic from '@/assets/professional.jpeg';
import originPic from '@/assets/personal.jpg';

type ProfileMode = 'professional' | 'personal';

export function HomePage() {
  const [mode, setMode] = useState<ProfileMode>('professional');

  const profiles = {
    professional: {
      name: 'Dasari Kalyan',
      role: 'Full-Stack Developer',
      bio: [
        "I'm a Full-Stack Developer who enjoys turning ideas into practical, production-ready products. I work across frontend and backend development, building applications, designing APIs, integrating databases, and delivering features that solve real-world problems.",
        "I've contributed to startup products, independently built and deployed applications, and worked with technologies like React, JavaScript, Python, FastAPI, Flask, and SQL/NoSQL databases.",
        "I believe in learning by building, taking ownership of what I create, and continuously improving through real-world engineering challenges.",
      ],
      image: formalPic,
    },
    personal: {
      name: 'Dasari Kalyan',
      role: 'Explorer',
      bio: [
        'I’m someone who loves exploring new technologies and creative ideas. In my free time, I experiment with novel writing, storytelling, and video editing. I enjoy learning different perspectives and turning them into something meaningful. Curiosity drives me, and creativity keeps me balanced.',
      ],
      image: originPic,
    },
  };

  const currentProfile = profiles[mode];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Profile Section */}
        <div className="grid md:grid-cols-2 gap-8 p-8 sm:p-12 lg:p-16">
          {/* Professional: Image Left, Text Right */}
          {/* Personal: Text Left, Image Right */}
          {mode === 'professional' ? (
            <>
              {/* Image */}
              <motion.div
                key={`${mode}-image`}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="flex items-center justify-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full blur-2xl opacity-20"></div>
                  <ImageWithFallback
                    src={currentProfile.image}
                    alt={currentProfile.name}
                    className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full object-cover shadow-2xl ring-4 ring-white"
                  />
                </div>
              </motion.div>

              {/* Text Block */}
              <motion.div
                key={`${mode}-content`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="flex flex-col justify-center space-y-6"
              >
                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
                    {currentProfile.name}
                  </h1>
                  <div className="flex items-center space-x-3">
                    <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                    <p className="text-2xl sm:text-3xl text-gray-700 font-medium">
                      {currentProfile.role}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {currentProfile.bio.map((paragraph, index) => (
                      <p key={index} className="text-base sm:text-lg text-gray-600 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            </>
          ) : (
            <>
              {/* Text Block */}
              <motion.div
                key={`${mode}-content`}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="flex flex-col justify-center space-y-6"
              >
                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
                    {currentProfile.name}
                  </h1>
                  <div className="flex items-center space-x-3">
                    <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                    <p className="text-2xl sm:text-3xl text-gray-700 font-medium">
                      {currentProfile.role}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {currentProfile.bio.map((paragraph, index) => (
                      <p key={index} className="text-base sm:text-lg text-gray-600 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Image */}
              <motion.div
                key={`${mode}-image`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="flex items-center justify-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full blur-2xl opacity-20"></div>
                  <ImageWithFallback
                    src={currentProfile.image}
                    alt={currentProfile.name}
                    className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full object-cover shadow-2xl ring-4 ring-white"
                  />
                </div>
              </motion.div>
            </>
          )}
        </div>

        {/* Toggle Section */}
        <div className="bg-gray-50 px-8 py-8 flex justify-center border-t border-gray-100">
          <div className="inline-flex items-center bg-white rounded-full p-1.5 shadow-lg ring-1 ring-gray-200">
            <button
              onClick={() => setMode('personal')}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                mode === 'personal'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Personal
            </button>
            <button
              onClick={() => setMode('professional')}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                mode === 'professional'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Professional
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}