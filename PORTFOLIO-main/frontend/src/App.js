import React, { useRef } from 'react';
import './App.css';
import { Linkedin, Mail, MapPin, ExternalLink, Briefcase, ChevronDown, Check } from 'lucide-react';

const App = () => {
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white font-bold text-sm">
                AM
              </div>
              <div>
                <div className="font-semibold text-gray-900">Aakansha Maurya</div>
                <div className="text-xs text-gray-600">Aspiring Product Manager</div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection(aboutRef)} className="text-gray-700 hover:text-gray-900 transition-colors" data-testid="nav-about">
                About
              </button>
              <button onClick={() => scrollToSection(experienceRef)} className="text-gray-700 hover:text-gray-900 transition-colors" data-testid="nav-experience">
                Experience
              </button>
              <button onClick={() => scrollToSection(projectsRef)} className="text-gray-700 hover:text-gray-900 transition-colors" data-testid="nav-projects">
                Projects
              </button>
              <button onClick={() => scrollToSection(skillsRef)} className="text-gray-700 hover:text-gray-900 transition-colors" data-testid="nav-skills">
                Skills
              </button>
              <button onClick={() => scrollToSection(contactRef)} className="text-gray-700 hover:text-gray-900 transition-colors" data-testid="nav-contact">
                Contact
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20" data-testid="hero-section">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex gap-4 justify-center mb-8">
            <a href="https://www.linkedin.com/in/aakanshamaurya" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors" data-testid="hero-linkedin">
              <Linkedin className="w-5 h-5 text-white" />
            </a>
            <a href="mailto:aakansha.maurya57@gmail.com" className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors" data-testid="hero-email">
              <Mail className="w-5 h-5 text-white" />
            </a>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4" data-testid="hero-title">
            Hello, I'm <span className="gradient-text">Aakansha.</span>
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8" data-testid="hero-subtitle">
            nice to meet you!
          </h2>

          <p className="text-xl text-gray-700 mb-4" data-testid="hero-description">
            I'm currently at <span className="font-semibold">Infopace Management</span> as a <span className="font-semibold">Project Associate Executive</span>, leading product programs and roadmap execution across B2B SaaS and accelerator platforms
          </p>

          <div className="flex items-center justify-center gap-2 text-gray-600 mb-12">
            <MapPin className="w-4 h-4" />
            <span>Living in Bangalore, India</span>
          </div>

          <button onClick={() => scrollToSection(aboutRef)} className="animate-bounce" data-testid="scroll-down-btn">
            <ChevronDown className="w-8 h-8 text-gray-400" />
          </button>
        </div>
      </section>

      {/* About Me Section */}
      <section ref={aboutRef} className="py-20 bg-white" data-testid="about-section">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12" data-testid="about-title">About Me</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-8" data-testid="about-description">
                Product-oriented professional with hands-on experience owning product programs, driving user research and roadmap execution for B2B SaaS and accelerator platforms. Strong exposure to product-led GTM alignment and cross-functional stakeholder execution.
              </p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Led end-to-end product ownership across 6-7 month lifecycle for partner-led internal tools</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Owned accelerator cohorts as scaled product, managing PRDs and MVP scoping for 100+ startups</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Drove cross-functional execution with Design, GTM, Investment, and Leadership teams</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Established execution discipline through PRDs, SOPs, case studies, and product playbooks</span>
                </li>
              </ul>

              <a
                href="https://www.linkedin.com/in/aakanshamaurya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
                data-testid="about-linkedin-cta"
              >
                Connect with me on LinkedIn
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
                    alt="Aakansha Maurya"
                    className="w-full h-full object-cover"
                    data-testid="about-profile-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section ref={experienceRef} className="py-20 bg-gray-50" data-testid="experience-section">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12" data-testid="experience-title">Experience</h2>

          <div className="space-y-8">
            {/* Experience 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200" data-testid="experience-card-1">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">Project Associate Executive</h3>
                    <p className="text-gray-600 font-medium">Infopace Management Private Limited</p>
                  </div>
                </div>
                <span className="text-gray-500 text-sm whitespace-nowrap">January 2025 — Present</span>
              </div>

              <p className="text-gray-700 mb-6">
                Owned accelerator cohorts as a scaled product, leading PRDs, MVP scoping, and GTM/investment hypotheses for 100+ startups. Partnered with 30+ enterprise clients to deliver growth accelerator, investment, and GCC solutions.
              </p>

              <div className="bg-blue-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Key Achievements:</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Driving ~25% outcome improvement for 100+ startups</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Closing 80+ proposals with ~30% higher win rate</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Led end-to-end product ownership of partner-led internal tool</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Built PRDs, SOPs, 15+ case studies, and centralized product playbook</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200" data-testid="experience-card-2">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">Data Analytics Intern</h3>
                    <p className="text-gray-600 font-medium">Tata Insights and Quants</p>
                  </div>
                </div>
                <span className="text-gray-500 text-sm whitespace-nowrap">March 2024 — June 2024</span>
              </div>

              <p className="text-gray-700 mb-6">
                Analyzed and processed 6000+ real-time images, implementing machine learning solutions. Built breast cancer classification model using neural networks.
              </p>

              <div className="bg-purple-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Key Achievements:</h4>
                <div className="grid md:grid-cols-3 gap-3">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Improved ML model accuracy by 35%</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Increased data accuracy by 45%</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Processed 6000+ real-time images</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} className="py-20 bg-white" data-testid="projects-section">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl md:text-5xl font-bold" data-testid="projects-title">Selected Projects</h2>
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors" data-testid="view-all-projects">
              View All
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-shadow" data-testid="project-card-1">
              <div className="relative h-64 overflow-hidden">
                <span className="absolute top-4 right-4 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium z-10">
                  Product Management
                </span>
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop"
                  alt="Accelerator Platform & Product Playbook"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Accelerator Platform & Product Playbook</h3>
                <p className="text-gray-700 mb-4">
                  Led end-to-end product ownership of a partner-led internal tool, establishing execution discipline through comprehensive PRDs, SOPs, and case studies for 100+ startups.
                </p>
                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Impact:</p>
                  <p className="text-sm text-gray-700">25% outcome improvement, 30% higher proposal win rate</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Product Strategy</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">PRDs</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">GTM Planning</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Stakeholder Management</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">2025</span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1">
                    View Details
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-shadow" data-testid="project-card-2">
              <div className="relative h-64 overflow-hidden">
                <span className="absolute top-4 right-4 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium z-10">
                  Research & Development
                </span>
                <img
                  src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=500&fit=crop"
                  alt="Uninterrupted Wireless Charging for EVs"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Uninterrupted Wireless Charging for EVs</h3>
                <p className="text-gray-700 mb-4">
                  Designed a coil-based wireless charging solution for on-the-move EV charging on expressways, improving efficiency and sustainability in electric vehicle infrastructure.
                </p>
                <div className="bg-purple-50 rounded-lg p-4 mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Impact:</p>
                  <p className="text-sm text-gray-700">~40% efficiency improvement, Published in UGC CARE</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">IoT</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Wireless Charging</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Embedded Systems</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Research</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">2024</span>
                  <button className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center gap-1">
                    View Details
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-shadow" data-testid="project-card-3">
              <div className="relative h-64 overflow-hidden">
                <span className="absolute top-4 right-4 bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium z-10">
                  Data Analytics
                </span>
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop"
                  alt="Breast Cancer Classification Model"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Breast Cancer Classification Model</h3>
                <p className="text-gray-700 mb-4">
                  Built a neural network model for breast cancer classification using medical data from scikit-learn. Implemented advanced data processing techniques on 6000+ real-time images.
                </p>
                <div className="bg-teal-50 rounded-lg p-4 mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Impact:</p>
                  <p className="text-sm text-gray-700">35% accuracy improvement in ML model</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Machine Learning</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Neural Networks</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Python</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Data Analytics</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">2024</span>
                  <button className="text-teal-600 hover:text-teal-700 font-medium text-sm flex items-center gap-1">
                    View Details
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-shadow" data-testid="project-card-4">
              <div className="relative h-64 overflow-hidden">
                <span className="absolute top-4 right-4 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium z-10">
                  Research
                </span>
                <img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=500&fit=crop"
                  alt="Cognitive Impact of Music & Mantra"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Cognitive Impact of Music & Mantra</h3>
                <p className="text-gray-700 mb-4">
                  Conducted multi-modal research using EEG, ECG, and fMRI to analyze the cognitive impact of music and mantras. Led to significant academic collaboration growth.
                </p>
                <div className="bg-orange-50 rounded-lg p-4 mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Impact:</p>
                  <p className="text-sm text-gray-700">80+ research papers, ~80% growth in academic collaboration</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Research</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Data Analysis</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">EEG</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">fMRI</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">2023-2024</span>
                  <button className="text-orange-600 hover:text-orange-700 font-medium text-sm flex items-center gap-1">
                    View Details
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Education Section */}
      <section ref={skillsRef} className="py-20 bg-gray-50" data-testid="skills-section">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12" data-testid="skills-title">Skills & Education</h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Skills */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Core Competencies</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">Product Discovery</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">PRDs & Documentation</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">Roadmap Planning</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">MVP Scoping & Validation</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">User Research</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">Stakeholder Analysis</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">Cross-functional Execution</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">Metrics-driven Decision Making</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">Process Improvement</p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                  <p className="text-gray-700 font-medium">Lean Six Sigma</p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Education</h3>
              <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
                <h4 className="text-xl font-bold text-gray-900 mb-2">Bachelor of Technology</h4>
                <p className="text-gray-700 font-medium mb-1">Electronics and Communication</p>
                <p className="text-gray-600 mb-3">Embedded Systems and Industrial IoT</p>
                <p className="text-gray-700 font-semibold mb-1">JAIN (Deemed-To-Be) University</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">2020 — 2024</span>
                  <span className="text-gray-900 font-medium">GPA: 3.3/4.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-20 bg-white" data-testid="contact-section">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Let's Connect</h2>
          <p className="text-xl text-gray-700 mb-12">
            I'm always open to discussing product management opportunities, collaborations, or just having a chat about product innovation.
          </p>
          <div className="flex gap-6 justify-center">
            <a
              href="https://www.linkedin.com/in/aakanshamaurya"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-lg"
              data-testid="contact-linkedin"
            >
              <Linkedin className="w-5 h-5" />
              <span className="font-medium">LinkedIn</span>
            </a>
            <a
              href="mailto:aakansha.maurya57@gmail.com"
              className="flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all shadow-lg"
              data-testid="contact-email"
            >
              <Mail className="w-5 h-5" />
              <span className="font-medium">Email</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
