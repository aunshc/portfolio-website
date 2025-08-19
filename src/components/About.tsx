import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, TrendingUp, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  const achievements = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Patent Co-Inventor",
      description: "Named as co-inventor for two patents - one issued for 'Performing Iterative Entity Discovery and Instrumentation' and filed for 'Creating and Maintaining an Entity Instrumentation Inventory'"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Industry Recognition",
      description: "Frequent speaker at industry conferences such as KubeCon and .conf, showcasing expertise in product strategy, public speaking, open source and Observability"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Leadership Impact",
      description: "Mentored two Product Managers, fostering their career growth and enabling successful delivery of high-priority features aligned with key adoption OKRs"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation Driver",
      description: "Tripled OpenTelemetry customer adoption for Splunk Observability and played a key role in Splunk being named as a Leader in the 2023, 2024 Gartner Magic Quadrant for APM"
    }
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About Me
            </h2>
            
            <div className="space-y-6 text-gray-600">
              <p className="text-lg leading-relaxed">
                I'm a Senior Product Manager at Splunk, a Cisco company, with over 6 years of experience 
                combining strong software engineering background with product strategy expertise. I specialize 
                in data collection and agent management for Splunk Observability, supporting 300+ integrations 
                that enable 2000+ customers to ingest up to 1.1 billion datapoints per minute.
              </p>
              
              <p className="text-lg leading-relaxed">
                My passion lies in leveraging data insights to drive product decisions and leading cross-functional 
                teams to deliver innovative solutions. I've successfully reduced Time To Value by 67% through 
                strategic product initiatives and improved logging performance by 10x by launching unified agent 
                deployment experiences.
              </p>
              
              <p className="text-lg leading-relaxed">
                Beyond product management, I'm an active mentor on ADPList, guiding Product Managers on career 
                development, strategy, and execution. I'm also a Pragmatic certified Product professional and 
                hold AWS Certified Solutions Architect Associate certification.
              </p>
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                  <img
                    src="/images/aunsh-headshot.png"
                    alt="Aunsh Chaudhari - Senior Product Manager"
                    className="w-full h-full object-cover object-center"
                    style={{
                      imageRendering: 'auto'
                    }}
                    onError={(e) => {
                      // Fallback to a placeholder if image doesn't load
                      e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face";
                    }}
                  />
                </div>
                {/* Decorative background elements */}
                <div className="absolute -top-2 -right-2 w-16 h-16 bg-primary-100 rounded-full opacity-50 -z-10"></div>
                <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-primary-200 rounded-full opacity-50 -z-10"></div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Achievements Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-8"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    {achievement.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900">
                    {achievement.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gray-50 rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Education & Certifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Education</h4>
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-gray-900">Master of Science in Computer Science</p>
                  <p className="text-gray-600">Northeastern University, Boston, USA</p>
                  <p className="text-sm text-gray-500">December 2018</p>
                  <p className="text-sm text-gray-600 mt-1">• Won Best User Experience award for 'Charles - Intelligent Chatbot' at GE Aviation Hackathon Challenge</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Bachelor of Engineering in Computer Engineering</p>
                  <p className="text-gray-600">University of Mumbai, Mumbai, India</p>
                  <p className="text-sm text-gray-500">May 2016</p>
                  <p className="text-sm text-gray-600 mt-1">• Event Head of Computer Society of India technical student chapter</p>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Certifications</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">Pragmatic certified Product professional</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">AWS Certified Solutions Architect Associate (SAA C02)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">Trinity College of London - Speech and Drama, Communication Skills (Grade 1-5)</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
