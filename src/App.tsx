import { useState, useEffect } from 'react';
import { ChevronDown, Target, TrendingUp, Mail, Phone, Menu, Linkedin, Award, Users, Lightbulb, Rocket, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "Machine Learning Engineer with 2+ years delivering LLM evaluation pipelines, NLP systems, and scalable ML workflows using Python, PyTorch/TensorFlow, SQL, AWS, and Spark. Built batch + near-real-time LLM quality measurement (relevance, contextual accuracy, consistency) across thousands of outputs per run, accelerating model and prompt iteration cycles by ~50%. Shipped LLM chatbot + intent/NER improvements that reduced fallback rates by 25% and increased first-response resolution by 30% in production.";

  const experience = [
    {
      company: "Campus AI (Connyct)",
      role: "Machine Learning Engineer Intern",
      location: "New York City, US",
      dates: "Dec. 2025 – Present",
      highlights: [
        "Architected and maintained automated LLM evaluation pipelines measuring relevance, contextual accuracy, and response consistency across academic and conversational workloads, enabling quantitative comparison of thousands of model outputs per run.",
        "Implemented batch and near-real-time evaluation workflows on AWS, processing 10K+ responses per iteration and reducing manual review effort by ~50% while improving evaluation throughput and reliability.",
        "Integrated LLM evaluation into an event-driven ML architecture with backend and infrastructure teams, accelerating iteration cycles by 2× using metric-driven feedback loops.",
        "Operationalized evaluation metrics dashboards and reporting, transforming raw model outputs into actionable quality signals that directly guided model selection and prompt refinements, improving internal benchmark scores across successive releases."
      ]
    },
    {
      company: "PrideVel Business Solutions LLC",
      role: "Software Engineer Intern",
      location: "Naperville, US",
      dates: "Aug. 2025 – Dec. 2025",
      highlights: [
        "Analyzed 1,000+ chat transcripts and user interaction logs to identify intent-recognition gaps and failure patterns, reducing fallback rates by 25% through data-driven prompt and taxonomy refinements.",
        "Developed a modular LLM chatbot framework using OpenAI APIs, enabling configurable dialog flows and tool-based responses that automated 60%+ of routine guest-service requests in production.",
        "Implemented NLP components (intent classification, NER, prompt engineering, response ranking) to improve LLM behavioral reliability and answer quality, increasing first-response resolution by 30% and raising intent-match accuracy across priority intents."
      ]
    },
    {
      company: "Sapana Steel Works",
      role: "Machine Learning & Data Science Intern",
      location: "Mumbai, India",
      dates: "Oct. 2022 – May. 2023",
      highlights: [
        "Built customer segmentation models (K-Means, DBSCAN) on 65+ production and client order records, identifying high-value segments that increased repeat orders by 15% through targeted outreach.",
        "Operationalized feature sets and scoring logic to drive hyper-personalized recommendations for priority segments, contributing to a 30% surge in new client acquisitions from precision-targeted campaigns."
      ]
    },
    {
      company: "Cavis Infotech Pvt Ltd",
      role: "Data Science Intern",
      location: "Mumbai, India",
      dates: "Jul. 2021 – Dec. 2021",
      highlights: [
        "Trained and deployed Gradient Boosting and XGBoost forecasting models on AWS SageMaker, improving demand prediction accuracy by 15% versus baseline regression and enabling near-real-time demand adjustments.",
        "Processed and standardized 20GB+ trip dataset using SQL, Pandas, and Dask, resolving timestamp, location, and duplicate-record inconsistencies to deliver a production-ready dataset that upgraded downstream model reliability and reporting accuracy."
      ]
    }
  ];

  const projects = [
    {
      title: "LISA Gravitational-Wave Foreground Classifier",
      subtitle: "White Dwarf Binaries Simulation",
      category: "ML/Physics",
      introduction: "Engineered HPC-scale feature extraction pipelines over 10M+ simulated signal samples, transforming raw gravitational-wave waveforms into model-ready features for supervised learning.",
      problem: "Gravitational-wave detection requires processing massive simulation datasets to identify detectable white dwarf binary signals from noise.",
      objective: "Build noise-robust classification models to separate detectable vs non-detectable sources under high-noise conditions.",
      methodology: [
        "Engineered HPC-scale feature extraction pipelines over 10M+ simulated signal samples.",
        "Transformed raw gravitational-wave waveforms into model-ready features for supervised learning.",
        "Trained and validated noise-robust classification models under high-noise conditions."
      ],
      results: [
        "Achieved predictions that matched reference distributions.",
        "Improved detection reliability across simulation runs.",
        "Successfully separated detectable vs non-detectable sources under high-noise conditions."
      ],
      conclusion: "Demonstrated ability to apply ML techniques to complex physics problems at HPC scale, delivering reliable detection systems."
    },
    {
      title: "Casual Experiment and Decision Prediction Platform",
      subtitle: "Causal Inference & Uplift Modeling",
      category: "ML/Experimentation",
      introduction: "Built an end-to-end causal decisioning platform in Python (S/T/X learners, policy optimizer, FastAPI inference, MLFlow tracking) on a simulated dataset of ~1.44M user-period records.",
      problem: "Traditional A/B testing doesn't capture individual treatment effects—need for causal inference to optimize treatment recommendations.",
      objective: "Enable treatment recommendations based on expected incremental value (uplift * value – cost) using causal ML.",
      methodology: [
        "Implemented S/T/X learners for causal effect estimation.",
        "Built policy optimizer for budget-constrained decision making.",
        "Deployed FastAPI inference endpoints with MLFlow tracking.",
        "Evaluated with causal and experimentation metrics on ~1.44M user-period records."
      ],
      results: [
        "Achieved +5.70 pp absolute lift in simulation.",
        "Delivered budget-constrained policy outcome of $198.9K expected incremental profit.",
        "Achieved 1.07x expected ROI in simulation."
      ],
      conclusion: "Showcased expertise in causal ML and experimentation, delivering measurable business value through intelligent treatment assignment."
    },
    {
      title: "Global Economic Forecaster",
      subtitle: "Multi-Country Time Series",
      category: "ML/Time Series",
      introduction: "Built multi-model forecasting pipeline (Polynomial Regression, Random Forest, time-series features) across 10+ countries, automating feature generation and model evaluation end-to-end.",
      problem: "Traditional ARIMA/SARIMA models lack accuracy and stability for multi-country economic forecasting.",
      objective: "Upscale forecast accuracy through advanced feature engineering and predictive modeling across country-level datasets.",
      methodology: [
        "Built multi-model forecasting pipeline with Polynomial Regression and Random Forest.",
        "Engineered time-series features across 10+ countries.",
        "Automated feature generation and model evaluation end-to-end."
      ],
      results: [
        "Upscaled forecast accuracy by 25% versus ARIMA/SARIMA baselines.",
        "Increased stability and generalization across country-level datasets.",
        "Delivered automated forecasting pipeline for multi-country economic indicators."
      ],
      conclusion: "Proved that modern ML approaches can significantly outperform traditional time-series methods in economic forecasting."
    }
  ];

  const skillCategories = [
    {
      icon: Target,
      title: 'Programming',
      skills: ['Python', 'SQL', 'R', 'C++', 'Bash', 'Git']
    },
    {
      icon: TrendingUp,
      title: 'ML / AI Frameworks',
      skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost', 'Hugging Face Transformers', 'Spark MLlib']
    },
    {
      icon: Users,
      title: 'Data & Big Data',
      skills: ['NumPy', 'Pandas', 'Apache Spark', 'Dask', 'Feature Engineering', 'Model Evaluation']
    },
    {
      icon: Lightbulb,
      title: 'NLP / LLM & Cloud',
      skills: ['NLP', 'Embeddings', 'Prompt Engineering', 'LLM Evaluation', 'AWS (SageMaker, Redshift)', 'Databricks', 'Snowflake', 'Kubernetes', 'A/B Testing', 'Causal Inference']
    }
  ];

  const education = [
    {
      school: "Northwestern University",
      degree: "Master of Science, Physics",
      location: "Evanston, IL",
      dates: "Sep. 2023 - Jun. 2025"
    },
    {
      school: "Dwarkadas J. Sanghvi College of Engineering, University of Mumbai",
      degree: "Bachelor of Technology, Electronics Engineering",
      location: "Mumbai, India",
      dates: "May. 2019 - Jun. 2023"
    }
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="flex items-center justify-between">

            {/* Logo */}
            <div className="text-xl md:text-2xl font-display text-black tracking-wide">
              NEEL NILESH PANCHAL
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="mb-12">
              <img 
                src="images/image.png"
                alt="Neeel Nilesh Panchal"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-black mb-6 tracking-wide">
              NEEL NILESH PANCHAL
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Machine Learning Engineer | LLM Evaluation & NLP
            </div>
            <div className="text-sm uppercase tracking-[0.3em] text-brown/80 mb-1">
              NEW YORK CITY, NY, USA
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🔧 VIEW EXPERIENCE
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                📬 CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'ITERATION SPEED', value: '2×', detail: 'Faster model cycles' },
              { label: 'FALLBACK REDUCTION', value: '25%', detail: 'LLM chatbot improvement' },
              { label: 'RESOLUTION RATE', value: '30%', detail: 'First-response increase' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown 
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              ML Engineer specializing in LLM evaluation, NLP systems, and scalable ML workflows.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'LLM Evaluation',
                detail: 'Built batch + near-real-time LLM quality measurement pipelines processing 10K+ responses per iteration, accelerating model and prompt iteration cycles by ~50%.'
              },
              {
                icon: Rocket,
                title: 'NLP Systems',
                detail: 'Shipped LLM chatbot + intent/NER improvements that reduced fallback rates by 25% and increased first-response resolution by 30% in production.'
              },
              {
                icon: Lightbulb,
                title: 'Scalable ML',
                detail: 'Delivered scalable ML workflows using Python, PyTorch/TensorFlow, SQL, AWS, and Spark with focus on production reliability and performance.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Delivering LLM evaluation pipelines, NLP systems, and scalable ML workflows.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} · {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              HPC-scale ML, causal inference, and multi-country forecasting systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
                <div className="mt-4 flex items-center text-brown hover:text-black transition-colors">
                  <span className="text-sm font-light">View Details</span>
                  <ExternalLink className="w-4 h-4 ml-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button 
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Technical toolkit for ML engineering and LLM evaluation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} · {edu.dates}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's build LLM evaluation systems and scalable ML workflows together.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a 
                href="tel:+17732992193"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 (773) 299-2193
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a 
                href="https://www.linkedin.com/in/neelpanchal11/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a 
                href="mailto:neelnpanchal@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                neelnpanchal@gmail.com
              </a>
            </div>
            <div className="flex items-center">
              <ExternalLink className="w-6 h-6 text-brown mr-6" />
              <a 
                href="https://github.com/neelnpanchal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2025 Neel Nilesh Panchal · Machine Learning Engineer | LLM Evaluation & NLP.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;