import React from 'react';
import { Database, Globe, Server, Code, Brain, Shield } from 'lucide-react';

const About = () => {
  const skills = [
    { 
      icon: <Server className="text-white" size={24} />, 
      title: "Backend Development",
      description: "Building secure REST APIs with Node.js, Express.js and role-based access control"
    },
    { 
      icon: <Brain className="text-white" size={24} />, 
      title: "Machine Learning",
      description: "Developing ML models for fraud detection, classification & predictive analytics"
    },
    { 
      icon: <Database className="text-white" size={24} />, 
      title: "Database Design",
      description: "Expert in MongoDB & SQL with advanced querying and data modeling"
    },
    { 
      icon: <Shield className="text-white" size={24} />, 
      title: "System Design",
      description: "Architecting scalable systems with authentication, security & clean APIs"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 p-14">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 dark:from-blue-400 dark:via-purple-400 dark:to-blue-400 mb-4">
            About Me 
          </h1>
          <div className="h-1 w-24 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map(({ icon, title, description }) => (
            <div 
              key={title}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500 dark:bg-blue-600 rounded-lg shrink-0">
                  {icon}
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-800 dark:text-gray-100 mb-2">{title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg mb-4">
            I'm a BE Computer Engineering student at <strong>Pune Institute of Computer Technology (2022–2026)</strong> with 
            a CGPA of 8.42. As a former Backend Developer Intern at PICT, I built secure REST APIs for 
            lab management with role-based access and scalable architectures.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg mb-4">
            My expertise spans backend systems, REST APIs, authentication, database design, and 
            machine learning applications. I'm passionate about transforming complex problems into 
            elegant, maintainable solutions.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
            Currently exploring <strong>System Design, Advanced DSA, and AI/ML applications</strong>. 
            I also served as a member of the Publicity & Design Team at XENIA 2023, PICT Pune, 
            designing posters, banners & digital content for cultural and technical events.
          </p>
        </div>

        {/* Certifications */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">🏆 Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-white dark:bg-gray-700 p-4 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-100">Machine Learning – NPTEL</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">December 2024</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white dark:bg-gray-700 p-4 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-100">Node.js, Express, MongoDB – Udemy</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">January 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;