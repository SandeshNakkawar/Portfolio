import React from "react";
import {
  Github,
  ExternalLink,
  Globe,
  Server,
  Database,
  Code2,
  Brain,
  Shield,
} from "lucide-react";
import projectFraud from "../assets/project_fraud.png";
import projectSahyadri from "../assets/project_sahyadri.png";
import projectTour from "../assets/project_tour.png";
import projectInsurance from "../assets/project_insurance.png";
import projectInterview from "../assets/project_interview.png";

function Projects() {
  const projects = [
    {
      title: "Sahyadri Saathi",
      subtitle: "Trekking Companion Platform",
      description:
        "A comprehensive trekking companion application for the Sahyadri mountain range. Features trail maps, weather forecasts, trek difficulty ratings, community features, and real-time navigation to help trekkers explore the Western Ghats safely and enjoyably.",
      image: projectSahyadri,
      github: "https://github.com/SandeshNakkawar/-Sahyadri-Saathi",
      demo: "",
      technologies: [
        {
          name: "JavaScript",
          icon: <Code2 size={16} />,
          color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/50 dark:text-yellow-300",
        },
        {
          name: "Node.js",
          icon: <Server size={16} />,
          color: "bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-300",
        },
        {
          name: "Express",
          icon: <Server size={16} />,
          color: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300",
        },
        {
          name: "MongoDB",
          icon: <Database size={16} />,
          color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-300",
        },
      ],
    },
    {
      title: "Credit Card Fraud Detection",
      subtitle: "ML-Powered Security System",
      description:
        "Production-oriented credit card fraud detection system using class-weighted XGBoost and business-driven threshold tuning on highly imbalanced transaction data. Features comprehensive data preprocessing, feature engineering, and model evaluation pipelines.",
      image: projectFraud,
      github: "https://github.com/SandeshNakkawar/Credit-Card-Fraud-Detection",
      demo: "",
      technologies: [
        {
          name: "Python",
          icon: <Code2 size={16} />,
          color: "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300",
        },
        {
          name: "XGBoost",
          icon: <Brain size={16} />,
          color: "bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-300",
        },
        {
          name: "Scikit-learn",
          icon: <Brain size={16} />,
          color: "bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-300",
        },
        {
          name: "Pandas",
          icon: <Database size={16} />,
          color: "bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-300",
        },
        {
          name: "Jupyter",
          icon: <Code2 size={16} />,
          color: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300",
        },
      ],
    },
    {
      title: "Tour Booking Platform",
      subtitle: "Full-Stack Travel Application",
      description:
        "A secure tour booking platform with JWT authentication, role-based access control, advanced querying, and Stripe payment integration. Built with the MERN stack for a seamless user experience from browsing tours to completing payments.",
      image: projectTour,
      github: "https://github.com/SandeshNakkawar/Tour-Booking-Platform",
      demo: "",
      technologies: [
        {
          name: "Node.js",
          icon: <Server size={16} />,
          color: "bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-300",
        },
        {
          name: "Express",
          icon: <Server size={16} />,
          color: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300",
        },
        {
          name: "MongoDB",
          icon: <Database size={16} />,
          color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-300",
        },
        {
          name: "Stripe",
          icon: <Shield size={16} />,
          color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-300",
        },
        {
          name: "JWT Auth",
          icon: <Shield size={16} />,
          color: "bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-300",
        },
      ],
    },
    {
      title: "Insurance Fraud Detection",
      subtitle: "Machine Learning Pipeline",
      description:
        "Automated insurance fraud detection using 8 different ML models. Includes comprehensive data preprocessing, feature engineering, and model evaluation. Decision Tree achieved 87% accuracy. Built with Python, TensorFlow, and scikit-learn.",
      image: projectInsurance,
      github: "https://github.com/SandeshNakkawar/Insurance-Fraud-Detection-using-Machine-Learning",
      demo: "",
      technologies: [
        {
          name: "Python",
          icon: <Code2 size={16} />,
          color: "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300",
        },
        {
          name: "TensorFlow",
          icon: <Brain size={16} />,
          color: "bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-300",
        },
        {
          name: "ML Models",
          icon: <Brain size={16} />,
          color: "bg-violet-100 text-violet-600 dark:bg-violet-900/50 dark:text-violet-300",
        },
        {
          name: "Pandas",
          icon: <Database size={16} />,
          color: "bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-300",
        },
      ],
    },
    {
      title: "AiCruiter",
      subtitle: "AI-Powered Interview Platform",
      description:
        "An intelligent AI-powered interview platform that streamlines the hiring process with automated question generation, candidate evaluation metrics, and comprehensive feedback scoring. Built for modern HR workflows.",
      image: projectInterview,
      github: "https://github.com/SandeshNakkawar/InterView-System",
      demo: "",
      technologies: [
        {
          name: "JavaScript",
          icon: <Code2 size={16} />,
          color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/50 dark:text-yellow-300",
        },
        {
          name: "Node.js",
          icon: <Server size={16} />,
          color: "bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-300",
        },
        {
          name: "Express",
          icon: <Server size={16} />,
          color: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300",
        },
        {
          name: "MongoDB",
          icon: <Database size={16} />,
          color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-300",
        },
      ],
    },
  ];

  return (
    <div className="bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block animate-fade-in mb-3">
            <span className="px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-sm font-medium">
              Portfolio Showcase
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 dark:from-blue-400 dark:via-purple-400 dark:to-blue-400 tracking-tight mb-3">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Explore my latest works showcasing backend development, machine learning,
            and full-stack engineering
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16 md:space-y-20">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center"
            >
              {/* Image Section */}
              <div
                className={`relative z-10 ${
                  index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="relative mx-auto max-w-md sm:max-w-lg p-2">
                  <div className="absolute -inset-3 bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 dark:opacity-40 blur-3xl group-hover:opacity-30 dark:group-hover:opacity-50 transition-opacity duration-500 rounded-2xl"></div>
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 z-10 mix-blend-overlay"></div>
                    <div className="w-full aspect-video">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="absolute -bottom-3 left-6 right-6 h-1 bg-gradient-to-r from-blue-500/0 via-blue-500/70 to-purple-500/0"></div>
                </div>
              </div>

              {/* Content Section */}
              <div
                className={`relative z-20 ${
                  index % 2 === 0 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="relative p-4 sm:p-5">
                  <div className="absolute -inset-3 bg-white/40 dark:bg-gray-800/40 rounded-3xl blur-2xl"></div>
                  <div className="relative space-y-4 sm:space-y-5">
                    <div className="space-y-2">
                      <span className="inline-block text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wide uppercase px-3 py-1 bg-blue-50 dark:bg-blue-900/30 rounded-full">
                        {project.subtitle}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <div
                          key={techIndex}
                          className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 rounded-full ${tech.color} shadow-sm hover:shadow-md transition-all duration-300 translate-y-0 hover:-translate-y-0.5 pb-0.5 hover:pb-0`}
                        >
                          {tech.icon}
                          <span className="text-xs font-medium">
                            {tech.name}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 sm:pt-3">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative flex items-center gap-1 sm:gap-2 px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white font-medium transition-all duration-300 translate-y-0 hover:-translate-y-0.5 pb-2 hover:pb-1.5 hover:shadow-lg hover:shadow-blue-500/30 text-xs sm:text-sm"
                        >
                          <span>Live Preview</span>
                          <ExternalLink
                            size={16}
                            className="transform group-hover:translate-x-1 transition-transform duration-300"
                          />
                          <div className="absolute inset-x-0 h-px bottom-0 bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 font-medium translate-y-0 hover:-translate-y-0.5 pb-2 hover:pb-1.5 text-xs sm:text-sm"
                      >
                        <Github size={16} />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
