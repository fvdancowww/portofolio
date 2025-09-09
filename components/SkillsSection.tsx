'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Shield, Brain, Code2, Database, Cloud, Lock, Cpu, Network, Eye } from 'lucide-react'

const SkillsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Cybersecurity',
      icon: Shield,
      color: 'cyber-accent',
      skills: [
        { name: 'Penetration Testing', level: 99, tools: ['Metasploit', 'Burp Suite', 'Nmap'] },
        { name: 'Threat Analysis', level: 98, tools: ['SIEM', 'MITRE ATT&CK', 'ThreatConnect'] },
        { name: 'Incident Response', level: 97, tools: ['Splunk', 'ELK Stack', 'SOAR'] },
        { name: 'Network Security', level: 96, tools: ['Wireshark', 'pfSense', 'Suricata'] },
      ]
    },
    {
      title: 'Artificial Intelligence',
      icon: Brain,
      color: 'cyber-blue',
      skills: [
        { name: 'Machine Learning', level: 98, tools: ['TensorFlow', 'PyTorch', 'Scikit-learn'] },
        { name: 'Deep Learning', level: 97, tools: ['Keras', 'Neural Networks', 'CNNs'] },
        { name: 'NLP', level: 96, tools: ['BERT', 'GPT', 'spaCy'] },
        { name: 'Computer Vision', level: 95, tools: ['OpenCV', 'YOLO', 'ResNet'] },
      ]
    },
    {
      title: 'Programming',
      icon: Code2,
      color: 'cyber-purple',
      skills: [
        { name: 'Python', level: 96, tools: ['Django', 'FastAPI', 'Pandas'] },
        { name: 'JavaScript/TypeScript', level: 97, tools: ['React', 'Node.js', 'Next.js'] },
        { name: 'PHP', level: 97, tools: ['Laravel', 'Lumen', 'Livewire', 'Filament'] },
        { name: 'Databases', level: 98, tools: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
      ]
    }
  ]

  const roleTechnologies = [
    {
      role: '🔐 Cybersecurity Engineer',
      icon: Shield,
      color: 'cyber-accent',
      technologies: {
        'OS & Platforms': ['Kali Linux', 'Parrot OS', 'Windows Server Security'],
        'Tools': ['Wireshark', 'Nmap', 'Metasploit', 'Burp Suite', 'Snort', 'Suricata'],
        'Cloud Security': ['AWS Security Hub', 'Azure Security Center', 'GCP Security Command Center'],
        'Monitoring': ['Splunk', 'ELK Stack (Elasticsearch, Logstash, Kibana)']
      }
    },
    {
      role: '🛡 Penetration Testing',
      icon: Lock,
      color: 'cyber-blue',
      technologies: {
        'Tools': ['Metasploit', 'Burp Suite Pro', 'OWASP ZAP', 'Nessus', 'Nikto', 'SQLmap'],
        'Exploitation': ['Hydra', 'John the Ripper', 'Hashcat'],
        'Wireless': ['Aircrack-ng', 'Kismet'],
        'Reporting': ['Dradis', 'Faraday']
      }
    },
    {
      role: '🤖 AI Engineer',
      icon: Brain,
      color: 'cyber-purple',
      technologies: {
        'Languages': ['Python', 'R', 'Julia'],
        'Frameworks': ['TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn'],
        'Tools': ['Jupyter Notebook', 'Google Colab'],
        'Platforms': ['AWS SageMaker', 'Azure ML', 'GCP Vertex AI']
      }
    },
    {
      role: '📊 Machine Learning Engineer',
      icon: Database,
      color: 'cyber-yellow',
      technologies: {
        'Frameworks': ['Scikit-learn', 'XGBoost', 'LightGBM'],
        'Languages': ['Python', 'R'],
        'Data Tools': ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
        'Pipelines': ['MLflow', 'Kubeflow', 'Airflow']
      }
    },
    {
      role: '🧠 Deep Learning Engineer',
      icon: Cpu,
      color: 'cyber-accent',
      technologies: {
        'Frameworks': ['PyTorch', 'TensorFlow', 'Keras'],
        'Specialized': ['Hugging Face Transformers', 'OpenCV', 'FastAI'],
        'Hardware': ['CUDA', 'cuDNN', 'NVIDIA GPUs'],
        'Tools': ['Jupyter', 'Colab', 'Weights & Biases']
      }
    },
    {
      role: '🗄 Database Engineer',
      icon: Database,
      color: 'cyber-blue',
      technologies: {
        'SQL Databases': ['MySQL', 'PostgreSQL', 'Oracle DB', 'MS SQL Server'],
        'NoSQL': ['MongoDB', 'Cassandra', 'Redis'],
        'Tools': ['DBeaver', 'pgAdmin', 'phpMyAdmin'],
        'Data Engineering': ['Apache Kafka', 'Hadoop', 'Spark']
      }
    },
    {
      role: '⚙️ Backend Developer',
      icon: Code2,
      color: 'cyber-purple',
      technologies: {
        'Languages': ['Java', 'Python (Django/Flask/FastAPI)', 'JavaScript (Node.js/Express)', 'PHP (Laravel)', 'Go'],
        'Databases': ['MySQL', 'PostgreSQL', 'MongoDB'],
        'Tools': ['Docker', 'Kubernetes', 'Postman', 'Git'],
        'APIs': ['REST', 'GraphQL'],
        'Cloud': ['AWS', 'Azure', 'GCP']
      }
    }
  ]

  return (
    <section id="skills" className="py-20 bg-cyber-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-blue mb-6">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive technical skills spanning cybersecurity, AI/ML, and modern development
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="space-y-12 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-cyber-accent/10 to-cyber-blue/10 rounded-xl blur-lg opacity-50" />
              <div className="relative bg-cyber-secondary/60 backdrop-blur-sm border border-gray-700/50 rounded-xl p-8">
                <div className="flex items-center mb-8">
                  <div className={`p-3 bg-${category.color}/20 rounded-lg mr-4`}>
                    <category.icon className={`h-8 w-8 text-${category.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                      className="space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-white">{skill.name}</span>
                        <span className={`text-${category.color} font-bold`}>{skill.level}%</span>
                      </div>
                      
                      {/* Skill Bar */}
                      <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1.5, delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5 }}
                          className={`h-full bg-gradient-to-r from-${category.color} to-${category.color}/70 rounded-full`}
                        />
                      </div>

                      {/* Tools */}
                      <div className="flex flex-wrap gap-2">
                        {skill.tools.map((tool, toolIndex) => (
                          <span
                            key={toolIndex}
                            className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-md"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technologies & Tools per Role */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-center text-white mb-8">
            Technologies & Tools per Role
          </h3>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {roleTechnologies.map((role, roleIndex) => (
              <motion.div
                key={roleIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 1 + roleIndex * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="absolute -inset-2 bg-gradient-to-r from-cyber-accent/10 to-cyber-blue/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
                  {/* Role Header */}
                  <div className="flex items-center mb-6">
                    <div className={`p-3 bg-${role.color}/20 rounded-lg mr-4`}>
                      <role.icon className={`h-6 w-6 text-${role.color}`} />
                    </div>
                    <h4 className="text-lg font-bold text-white">{role.role}</h4>
                  </div>

                  {/* Technologies by Category */}
                  <div className="space-y-4">
                    {Object.entries(role.technologies).map(([category, tools], categoryIndex) => (
                      <div key={categoryIndex}>
                        <h5 className="text-sm font-semibold text-cyber-accent mb-2">{category}:</h5>
                        <div className="flex flex-wrap gap-2">
                          {tools.map((tool: string, toolIndex: number) => (
                            <span
                              key={toolIndex}
                              className="px-2 py-1 bg-cyber-bg/50 border border-gray-700 rounded-md text-xs text-gray-300 hover:border-cyber-accent/30 transition-colors duration-200"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Preview removed as requested */}
      </div>
    </section>
  )
}

export default SkillsSection 