import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, Linkedin, Twitter, Instagram, 
  Code, Palette, PenTool, 
  Server, Database, Layout, 
  ChevronRight, ChevronLeft, 
  MapPin, Phone, Mail, Send,
  Menu, X, ExternalLink
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInAnonymously, 
  signInWithCustomToken,
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  serverTimestamp 
} from 'firebase/firestore';

// --- FIREBASE CONFIGURATION (Environment Integrated) ---
const firebaseConfig = JSON.parse(__firebase_config || '{}');
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// --- DATA CONSTANTS ---
const PROFILES = [
  {
    id: 1,
    name: "Siyam",
    role: "Full Stack Developer",
    description: "I specialize in building scalable web applications using the MERN stack. Passionate about clean code and modern architecture.",
    image: "img1.jpg",
    skills: ["React", "Node.js", "MongoDB", "Python"],
    social: { linkedin: "#", github: "#", twitter: "#" }
  },
  {
    id: 2,
    name: "Fahim",
    role: "UI/UX Designer",
    description: "Crafting intuitive and aesthetic user experiences. I bridge the gap between complex logic and beautiful design.",
    image: "img2.jpg",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
    social: { linkedin: "#", dribbble: "#", instagram: "#" }
  },
  {
    id: 3,
    name: "Alex",
    role: "Content Strategist",
    description: "Turning technical concepts into compelling narratives. I help brands find their voice in the digital noise.",
    image: "img3.jpg",
    skills: ["Copywriting", "SEO", "Storytelling", "Editing"],
    social: { twitter: "#", medium: "#", linkedin: "#" }
  }
];

const SERVICES = [
  {
    icon: <Code className="w-8 h-8" />,
    title: "Web Development",
    desc: "Custom, responsive, and high-performance websites built with modern technologies like React and Tailwind."
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: "UI/UX Design",
    desc: "User-centered design solutions that look amazing and work perfectly across all devices."
  },
  {
    icon: <PenTool className="w-8 h-8" />,
    title: "Technical Writing",
    desc: "Clear, concise, and engaging technical documentation, tutorials, and blog posts."
  }
];

const SKILLS = [
  { name: "HTML5", icon: <Layout />, level: 95 },
  { name: "CSS3", icon: <Palette />, level: 90 },
  { name: "JavaScript", icon: <Code />, level: 85 },
  { name: "React", icon: <Database />, level: 90 },
  { name: "Python", icon: <Server />, level: 80 },
  { name: "MongoDB", icon: <Database />, level: 75 },
];

const EXPERIENCE = [
  {
    year: "2023 - Present",
    role: "Freelance Web Developer",
    company: "Self-Employed",
    desc: "Building custom sites for clients, improving UI/UX, and optimizing performance for global businesses."
  },
  {
    year: "2022 - 2023",
    role: "Junior Frontend Dev",
    company: "Tech Solutions Ltd",
    desc: "Collaborated with senior developers to implement responsive designs and interactive features."
  }
];

// --- COMPONENTS ---

const Navigation = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'Services', 'Skills', 'Experience', 'Contact'];

  const scrollTo = (id) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-white tracking-tighter">
          Siyam<span className="text-rose-500">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <button 
              key={link} 
              onClick={() => scrollTo(link)}
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${activeSection === link.toLowerCase() ? 'text-rose-500' : 'text-gray-300'}`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-neutral-900/95 backdrop-blur-xl border-t border-neutral-800 p-6 flex flex-col gap-4 md:hidden">
            {links.map((link) => (
              <button 
                key={link} 
                onClick={() => scrollTo(link)}
                className="text-left text-lg font-medium text-gray-300 hover:text-rose-500"
              >
                {link}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const handleSlide = (direction) => {
    if (animating) return;
    setAnimating(true);
    if (direction === 'next') {
      setCurrent((prev) => (prev + 1) % PROFILES.length);
    } else {
      setCurrent((prev) => (prev - 1 + PROFILES.length) % PROFILES.length);
    }
    setTimeout(() => setAnimating(false), 500);
  };

  const profile = PROFILES[current];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-neutral-950">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-rose-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left: Content */}
        <div className={`space-y-6 transition-all duration-500 transform ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <div className="inline-block px-4 py-2 bg-neutral-800/50 rounded-full border border-neutral-700">
            <span className="text-rose-500 font-semibold tracking-wide text-sm uppercase">Meet The Team</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Hello, I'm <br />
            <span className="text-rose-500">{profile.name}</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300 font-light">
            {profile.role}
          </h2>
          <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
            {profile.description}
          </p>
          
          <div className="flex items-center gap-4 pt-4">
            <button className="px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-full font-medium transition-all shadow-lg shadow-rose-600/25">
              Hire Me
            </button>
            <div className="flex gap-4 px-6">
              <Github className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        {/* Right: Slider Image */}
        <div className="relative h-[500px] flex items-center justify-center">
          
          {/* Navigation Controls */}
          <div className="absolute z-20 w-full flex justify-between px-4 md:px-0 top-1/2 -translate-y-1/2 md:top-auto md:bottom-0 md:translate-y-0 md:justify-end md:gap-4">
            <button 
              onClick={() => handleSlide('prev')}
              className="w-12 h-12 rounded-full border border-neutral-700 bg-black/50 backdrop-blur text-white flex items-center justify-center hover:bg-rose-600 hover:border-rose-600 transition-all"
            >
              <ChevronLeft />
            </button>
            <button 
              onClick={() => handleSlide('next')}
              className="w-12 h-12 rounded-full border border-neutral-700 bg-black/50 backdrop-blur text-white flex items-center justify-center hover:bg-rose-600 hover:border-rose-600 transition-all"
            >
              <ChevronRight />
            </button>
          </div>

          {/* Image Card */}
          <div className={`relative w-[320px] h-[420px] md:w-[400px] md:h-[500px] transition-all duration-700 transform ${animating ? 'scale-95 opacity-50 rotate-1' : 'scale-100 opacity-100 rotate-0'}`}>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60 rounded-2xl" />
            <img 
              src={profile.image} 
              alt={profile.name}
              className="w-full h-full object-cover rounded-2xl shadow-2xl border border-neutral-800"
            />
            {/* Floating Skill Badge */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-neutral-900 p-4 rounded-xl border border-neutral-800 shadow-xl hidden md:block">
              <p className="text-xs text-gray-400 mb-2">Core Competency</p>
              <div className="flex gap-2">
                {profile.skills.slice(0, 3).map(skill => (
                  <span key={skill} className="text-xs px-2 py-1 bg-neutral-800 text-rose-400 rounded-md">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const SectionHeader = ({ title, subtitle }) => (
  <div className="text-center mb-16">
    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{title}</h2>
    <div className="w-20 h-1 bg-rose-600 mx-auto rounded-full mb-4" />
    {subtitle && <p className="text-gray-400 max-w-xl mx-auto">{subtitle}</p>}
  </div>
);

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [user, setUser] = useState(null);

  // Auth Handling
  useEffect(() => {
    const initAuth = async () => {
      if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }
    };
    initAuth();
    return onAuthStateChanged(auth, setUser);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
        setStatus('error');
        return;
    }
    setStatus('loading');

    try {
      // Writing to /artifacts/{appId}/public/data/messages
      // This mimics the MongoDB functionality by storing data in the cloud
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'messages'), {
        ...formData,
        userId: user.uid,
        createdAt: serverTimestamp()
      });
      
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-neutral-900 p-8 rounded-2xl border border-neutral-800 shadow-xl">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
          <input 
            type="text" 
            required
            className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-colors"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Your Email</label>
          <input 
            type="email" 
            required
            className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-colors"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
          <textarea 
            required
            className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg px-4 py-3 h-32 resize-none focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-colors"
            placeholder="Tell me about your project..."
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
          />
        </div>

        <button 
          disabled={status === 'loading'}
          className={`w-full py-4 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2
            ${status === 'loading' ? 'bg-neutral-700 cursor-wait' : 
              status === 'success' ? 'bg-green-600' : 'bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-600/20'}`}
        >
          {status === 'loading' && "Sending..."}
          {status === 'success' && "Message Sent!"}
          {status === 'error' && "Error. Try again."}
          {status === 'idle' && (
            <>Send Message <Send className="w-4 h-4" /></>
          )}
        </button>

        {status === 'success' && (
          <p className="text-green-500 text-sm text-center mt-2">
            Thanks! I've received your message in the database.
          </p>
        )}
      </div>
    </form>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Intersection Observer for Active Links
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('section').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-rose-500 selection:text-white">
      <Navigation activeSection={activeSection} />
      
      <HeroSlider />

      {/* Services */}
      <section id="services" className="py-24 bg-neutral-950">
        <div className="container mx-auto px-6">
          <SectionHeader title="My Services" subtitle="Specialized solutions tailored to your business needs" />
          
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <div key={idx} className="group p-8 bg-neutral-900 rounded-2xl border border-neutral-800 hover:border-rose-600/50 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-rose-900/10">
                <div className="w-16 h-16 bg-neutral-800 rounded-xl flex items-center justify-center text-rose-500 mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 bg-black relative overflow-hidden">
        {/* Decorative BG */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-rose-900/5 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeader title="Technical Skills" />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {SKILLS.map((skill, idx) => (
              <div key={idx} className="flex flex-col items-center p-6 bg-neutral-900/50 rounded-xl border border-neutral-800 backdrop-blur-sm hover:bg-neutral-800 transition-colors">
                <div className="text-rose-500 mb-4 scale-125">
                  {skill.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{skill.name}</h3>
                <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-rose-600 h-full rounded-full" 
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500 mt-2">{skill.level}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24 bg-neutral-950">
        <div className="container mx-auto px-6">
          <SectionHeader title="Experience" />
          
          <div className="max-w-3xl mx-auto">
            {EXPERIENCE.map((item, idx) => (
              <div key={idx} className="relative pl-8 md:pl-0">
                {/* Timeline Line */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-neutral-800 -translate-x-1/2" />
                
                <div className={`md:flex items-center justify-between mb-12 ${idx % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                  <div className="hidden md:block w-5/12" />
                  
                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-rose-600 rounded-full border-4 border-black -translate-x-[5px] md:-translate-x-1/2 mt-1.5" />
                  
                  <div className="md:w-5/12 bg-neutral-900 p-6 rounded-xl border border-neutral-800 hover:border-rose-500/30 transition-colors">
                    <span className="text-rose-500 font-bold text-sm mb-1 block">{item.year}</span>
                    <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                    <h4 className="text-gray-400 text-sm mb-4">{item.company}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold mb-6">Let's work together</h2>
              <p className="text-gray-400 text-lg mb-12">
                Have a project in mind? I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center text-rose-500 shrink-0">
                    <Mail />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Email Me</h3>
                    <p className="text-gray-400">mdsiyam@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center text-rose-500 shrink-0">
                    <Phone />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Call Me</h3>
                    <p className="text-gray-400">+880 130 691 7947</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center text-rose-500 shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Location</h3>
                    <p className="text-gray-400">Mymensingh, Bangladesh</p>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="py-8 bg-neutral-950 border-t border-neutral-900 text-center text-gray-500 text-sm">
        <p>&copy; 2025 Siyam Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}