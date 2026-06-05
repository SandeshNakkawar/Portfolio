import React from "react";
import { Server, Database, Shield, Code2, Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";
import experienceIntern from "../assets/experience_intern.png";

function Experience() {
  const experiences = [
    {
      role: "Backend Developer Intern",
      company: "PICT (Pune Institute of Computer Technology)",
      type: "Internship",
      duration: "2023 – 2024",
      location: "Pune, Maharashtra, India",
      image: experienceIntern,
      description:
        "Developed and maintained secure REST APIs for the institute's lab management system. Implemented role-based access control (RBAC) to enforce granular permissions across different user roles — students, faculty, and administrators. Collaborated with senior developers to design scalable backend architectures that handled concurrent requests efficiently.",
      achievements: [
        "Built RESTful APIs with Node.js & Express.js for lab resource allocation",
        "Implemented JWT-based authentication with RBAC for 3 user roles",
        "Designed MongoDB schemas for efficient querying of lab schedules",
        "Reduced API response time by optimizing database queries and indexing",
      ],
      technologies: [
        {
          name: "Node.js",
          icon: <Server size={16} />,
          color: "bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-300",
        },
        {
          name: "Express.js",
          icon: <Server size={16} />,
          color: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300",
        },
        {
          name: "MongoDB",
          icon: <Database size={16} />,
          color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-300",
        },
        {
          name: "JWT Auth",
          icon: <Shield size={16} />,
          color: "bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-300",
        },
        {
          name: "REST APIs",
          icon: <Code2 size={16} />,
          color: "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300",
        },
        {
          name: "RBAC",
          icon: <Shield size={16} />,
          color: "bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-300",
        },
      ],
    },
  ];

  return (
    <div className="bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-3">
            <span className="px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 text-sm font-medium">
              Work History
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 dark:from-purple-400 dark:via-blue-400 dark:to-purple-400 tracking-tight mb-3">
            Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Professional journey building real-world backend systems and scalable architectures
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto mt-6" />
        </div>

        {/* Experience Cards */}
        <div className="space-y-16 sm:space-y-20">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center"
            >
              {/* Image Section */}
              <div className={`relative z-10 ${index % 2 === 0 ? "lg:order-1" : "lg:order-2"}`}>
                <div className="relative mx-auto max-w-md sm:max-w-lg p-2">
                  <div className="absolute -inset-3 bg-gradient-to-r from-purple-500 to-blue-500 opacity-20 dark:opacity-40 blur-3xl group-hover:opacity-30 dark:group-hover:opacity-50 transition-opacity duration-500 rounded-2xl" />
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 dark:from-purple-500/20 dark:to-blue-500/20 z-10 mix-blend-overlay" />
                    <div className="w-full aspect-video">
                      <img
                        src={exp.image}
                        alt={exp.role}
                        className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="absolute -bottom-3 left-6 right-6 h-1 bg-gradient-to-r from-purple-500/0 via-purple-500/70 to-blue-500/0" />
                </div>
              </div>

              {/* Content Section */}
              <div className={`relative z-20 ${index % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}>
                <div className="relative p-4 sm:p-5">
                  <div className="absolute -inset-3 bg-white/40 dark:bg-gray-800/40 rounded-3xl blur-2xl" />
                  <div className="relative space-y-4 sm:space-y-5">

                    {/* Role & Company */}
                    <div className="space-y-2">
                      <span className="inline-block text-xs sm:text-sm font-semibold text-purple-600 dark:text-purple-400 tracking-wide uppercase px-3 py-1 bg-purple-50 dark:bg-purple-900/30 rounded-full">
                        {exp.type}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 tracking-tight">
                        {exp.role}
                      </h3>
                      <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                        {exp.company}
                      </p>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-purple-500" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-blue-500" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Key Achievements
                      </p>
                      <ul className="space-y-1.5">
                        {exp.achievements.map((point, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <div
                          key={techIndex}
                          className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 rounded-full ${tech.color} shadow-sm hover:shadow-md transition-all duration-300 translate-y-0 hover:-translate-y-0.5`}
                        >
                          {tech.icon}
                          <span className="text-xs font-medium">{tech.name}</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline note at bottom */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border border-purple-100 dark:border-purple-800/40 shadow-sm">
            <Briefcase size={16} className="text-purple-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
              Open to full-time roles & new opportunities
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
