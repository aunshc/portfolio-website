import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Splunk Observability - OpenTelemetry Integration",
    description: "Led the strategic initiative to triple OpenTelemetry customer adoption for Splunk Observability. Reduced Time To Value by 67% through automatic discovery and configuration across hosts and Kubernetes infrastructure. Improved logging performance by 10x with unified agent deployment experience.",
    technologies: ["OpenTelemetry", "Kubernetes", "AWS", "GCP", "Product Strategy", "Observability"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    liveUrl: "https://www.splunk.com/en_us/observability.html",
    featured: true
  },
  {
    id: 2,
    title: "Getting Data In Inventory - Patent Innovation",
    description: "Co-invented and successfully launched the Getting Data In Inventory feature, resulting in two patents: 'Performing Iterative Entity Discovery and Instrumentation' (issued) and 'Creating and Maintaining an Entity Instrumentation Inventory' (filed).",
    technologies: ["Patent Development", "Entity Discovery", "Instrumentation", "Product Innovation"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    featured: true
  },
  {
    id: 3,
    title: "Shutterfly Cloud Migration & Cost Optimization",
    description: "Reduced image storage costs in AWS by 40% and on-prem footprint by 75%, accomplishing 100 petabytes of data migration. Contributed to open source Feature Flags For Java project and implemented dynamic configuration for cloud backend services.",
    technologies: ["AWS", "Java", "Cloud Migration", "Cost Optimization", "Feature Flags", "Data Migration"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    githubUrl: "https://github.com/featureflags4j/feature-flags-for-java",
    featured: false
  },
  {
    id: 4,
    title: "Chewy Customer Search & Product Discovery",
    description: "Improved customer service response time by 30% by designing and developing customer search core with Solr and Lucene. Increased product discovery by 2x by analyzing top 1M queries with SQL to prepare data for autocomplete service.",
    technologies: ["Solr", "Lucene", "SQL", "Search Algorithms", "Autocomplete", "Customer Analytics"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    featured: false
  },
  {
    id: 5,
    title: "FedRAMP Compliance Strategy",
    description: "Led requirements gathering and execution strategy for making Splunk Observability Cloud platform compliant with federal security standards. Contributed to achieving 'FedRAMP In Process' status through strategic planning and cross-functional collaboration.",
    technologies: ["FedRAMP", "Federal Compliance", "Security Standards", "Product Strategy", "Cross-functional Leadership"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    featured: false
  },
  {
    id: 6,
    title: "Charles - Intelligent Chatbot",
    description: "Won Best User Experience award for 'Charles - Intelligent Chatbot' at GE Aviation Hackathon Challenge. Developed an innovative chatbot solution demonstrating expertise in AI/ML and user experience design.",
    technologies: ["AI/ML", "Chatbot", "User Experience", "Hackathon", "Innovation"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    featured: false
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="section-padding bg-gray-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Projects & Initiatives
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Key projects and initiatives I've led, showcasing my expertise in product strategy, 
            technical innovation, and delivering measurable business impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects.filter(project => project.featured).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  {project.githubUrl && (
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </motion.a>
                  )}
                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Learn More
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.filter(project => !project.featured).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              </div>
              
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex gap-2">
                  {project.githubUrl && (
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-xs text-gray-600 hover:text-primary-600 transition-colors duration-200"
                    >
                      <Github className="w-3 h-3 inline mr-1" />
                      Code
                    </motion.a>
                  )}
                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-xs text-gray-600 hover:text-primary-600 transition-colors duration-200"
                    >
                      <ExternalLink className="w-3 h-3 inline mr-1" />
                      Learn More
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.a
            href="https://www.linkedin.com/in/aunsh-chaudhari/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center gap-2"
          >
            View More on LinkedIn
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
