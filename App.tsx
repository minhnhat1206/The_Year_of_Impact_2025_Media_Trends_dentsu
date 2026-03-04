
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Menu, X, Share2 } from 'lucide-react';
import { MediaTrendsHero } from './components/MediaTrendsHero';
import { ImpactPortal, AISandbox, FandomDecoder, QualityAuditor, GlobalChessboard } from './components/InteractiveScenarios';
import { reportData } from './data';

const ParallaxSection = ({ children }: { children: React.ReactNode }) => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="part3" ref={ref} className="py-32 bg-stone-900 text-stone-100 relative overflow-hidden">
        {/* Background Image with Parallax */}
        <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div style={{ y, height: "120%" }} className="relative w-full">
            <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
                alt="Modern Architecture Structure" 
                className="w-full h-full object-cover opacity-10 grayscale"
                referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900 via-stone-900/95 to-stone-900"></div>
        </motion.div>
        </div>
        {children}
    </section>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white font-sans">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-stone-900 rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1">d</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              dentsu <span className="font-normal text-stone-500">2025</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            {reportData.sections.map(section => (
               <a key={section.id} href={`#${section.id}`} onClick={scrollToSection(section.id)} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">
                 {section.part ? `Part ${section.part}` : section.title}
               </a>
            ))}
            <button className="px-5 py-2 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors shadow-sm cursor-pointer flex items-center gap-2">
              <Share2 size={14} /> Share
            </button>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            {reportData.sections.map(section => (
               <a key={section.id} href={`#${section.id}`} onClick={scrollToSection(section.id)} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">
                 {section.title}
               </a>
            ))}
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-stone-100">
        <MediaTrendsHero />
        
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.8)_0%,rgba(249,248,244,0.4)_50%,rgba(249,248,244,0.1)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="inline-block mb-4 px-3 py-1 border border-stone-900 text-stone-900 text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30"
          >
            {reportData.metadata.edition}
          </motion.div>
          <motion.h1 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="font-serif text-5xl md:text-7xl lg:text-9xl font-medium leading-tight md:leading-[0.9] mb-8 text-stone-900 drop-shadow-sm"
          >
            The Year <br/><span className="italic font-normal text-stone-600 text-4xl md:text-6xl block mt-4">of Impact</span>
          </motion.h1>
          <motion.p 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-2xl mx-auto text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-12"
          >
            2025 Media Trends: Innovating to Impact
          </motion.p>
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="flex justify-center"
          >
             <a href="#intro" onClick={scrollToSection('intro')} className="group flex flex-col items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer">
                <span>EXPLORE</span>
                <span className="p-2 border border-stone-300 rounded-full group-hover:border-stone-900 transition-colors bg-white/50">
                    <ArrowDown size={16} />
                </span>
             </a>
          </motion.div>
        </div>
      </header>

      <main>
        {/* Introduction */}
        <section id="intro" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16">
              <div className="md:col-span-4">
                <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">Introduction</div>
                <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">{reportData.sections[0].headline}</h2>
                <div className="w-16 h-1 bg-nobel-gold mb-6"></div>
                <div className="relative mt-8 group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-nobel-gold to-stone-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop" 
                    alt="AI Neural Network Visualization" 
                    className="relative w-full aspect-[4/3] object-cover rounded-lg shadow-lg grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <p className="mt-2 text-xs text-stone-400 italic text-right">Visualizing the algorithmic landscape</p>
                </div>
                <div className="flex items-center gap-4 mt-8">
                    <div className="text-sm font-bold uppercase tracking-widest text-stone-900">{reportData.sections[0].author}</div>
                    <div className="h-px w-8 bg-stone-300"></div>
                    <div className="text-xs text-stone-500">{reportData.sections[0].role}</div>
                </div>
              </div>
              <div className="md:col-span-8 text-lg text-stone-600 leading-relaxed space-y-6">
                {reportData.sections[0].content?.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
            
            {/* Interactive Scenario: Impact Portal */}
            <ImpactPortal />
          </div>
        </section>

        {/* Part 1: AI Impact */}
        <section id="part1" className="py-24 bg-stone-50 border-t border-stone-200">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16 items-center">
                    <div className="relative z-10">
                        <div className="text-6xl font-serif text-stone-200 font-bold absolute -mt-10 -ml-4 z-0">01</div>
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-900 text-white text-xs font-bold tracking-widest uppercase rounded-full mb-6">
                                PART 01
                            </div>
                            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">{reportData.sections[1].title}</h2>
                            <p className="text-xl text-stone-600 leading-relaxed">{reportData.sections[1].description}</p>
                        </div>
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-0 bg-nobel-gold/10 rounded-2xl transform rotate-3 transition-transform group-hover:rotate-6"></div>
                        <div className="overflow-hidden rounded-2xl shadow-2xl transform group-hover:-translate-y-2 transition-all duration-700">
                            <img 
                            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop" 
                            alt="AI Assistant Interface" 
                            className="relative w-full h-80 object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                            referrerPolicy="no-referrer"
                            />
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <p className="text-xs font-mono text-stone-800">Figure 1.1: Generative AI moving from chatbox to embedded utility.</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    {reportData.sections[1].trends?.map((trend, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
                            <div className="text-nobel-gold font-serif text-xl mb-4">Trend {trend.id}</div>
                            <h3 className="font-bold text-xl mb-4 text-stone-900">{trend.title}</h3>
                            <p className="text-stone-600 text-sm leading-relaxed">{trend.content}</p>
                        </div>
                    ))}
                </div>

                {/* Interactive Scenario: AI Sandbox */}
                <AISandbox />
            </div>
        </section>

        {/* Part 2: Stories Expanded */}
        <section id="part2" className="py-24 bg-white border-t border-stone-200">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16 items-center">
                    <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
                        <div className="space-y-4 mt-8">
                           <img 
                                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" 
                                alt="Streaming Content" 
                                className="w-full h-48 object-cover rounded-xl shadow-lg grayscale hover:grayscale-0 transition-all duration-700"
                                referrerPolicy="no-referrer"
                            />
                            <p className="text-xs text-stone-500 font-medium">Streaming Fandoms</p>
                        </div>
                        <div className="space-y-4">
                            <img 
                                src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=1000&auto=format&fit=crop" 
                                alt="Niche Community Gathering" 
                                className="w-full h-64 object-cover rounded-xl shadow-lg grayscale hover:grayscale-0 transition-all duration-700"
                                referrerPolicy="no-referrer"
                            />
                             <p className="text-xs text-stone-500 font-medium">Niche Communities</p>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2 text-right relative">
                        <div className="text-6xl font-serif text-stone-100 font-bold absolute -mt-10 right-0 z-0 mr-6">02</div>
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-600 text-white text-xs font-bold tracking-widest uppercase rounded-full mb-6">
                                PART 02
                            </div>
                            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">{reportData.sections[2].title}</h2>
                            <p className="text-xl text-stone-600 leading-relaxed">{reportData.sections[2].description}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    {reportData.sections[2].trends?.map((trend, idx) => (
                        <div key={idx} className="bg-stone-50 p-8 rounded-xl border border-stone-100 hover:border-orange-200 transition-colors">
                            <div className="text-orange-600 font-serif text-xl mb-4">Trend {trend.id}</div>
                            <h3 className="font-bold text-xl mb-4 text-stone-900">{trend.title}</h3>
                            <p className="text-stone-600 text-sm leading-relaxed">{trend.content}</p>
                        </div>
                    ))}
                </div>

                {/* Interactive Scenario: Fandom Decoder */}
                <FandomDecoder />
            </div>
        </section>

        {/* Part 3: Quest for Quality */}
        <ParallaxSection>
            <div className="container mx-auto px-6 relative z-10">
                <div className="mb-16 max-w-3xl">
                    <div className="text-6xl font-serif text-stone-800 font-bold absolute -mt-10 -ml-4 z-0">03</div>
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-700 text-white text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-600">
                            PART 03
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">{reportData.sections[3].title}</h2>
                        <p className="text-xl text-stone-400 leading-relaxed">{reportData.sections[3].description}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    {reportData.sections[3].trends?.map((trend, idx) => (
                        <div key={idx} className="bg-stone-800/50 p-8 rounded-xl border border-stone-700 hover:bg-stone-800 transition-colors backdrop-blur-sm">
                            <div className="text-nobel-gold font-serif text-xl mb-4">Trend {trend.id}</div>
                            <h3 className="font-bold text-xl mb-4 text-white">{trend.title}</h3>
                            <p className="text-stone-400 text-sm leading-relaxed">{trend.content}</p>
                        </div>
                    ))}
                </div>

                {/* Interactive Scenario: Quality Auditor */}
                <QualityAuditor />
            </div>
        </ParallaxSection>

        {/* Part 4: Unevenly Distributed */}
        <section id="part4" className="py-24 bg-white border-t border-stone-200">
            <div className="container mx-auto px-6">
                <div className="mb-16 max-w-3xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-200 text-stone-800 text-xs font-bold tracking-widest uppercase rounded-full mb-6">
                        PART 04
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">{reportData.sections[4].title}</h2>
                    <p className="text-xl text-stone-600 leading-relaxed">{reportData.sections[4].description}</p>
                    <div className="relative mt-12 inline-block w-full max-w-4xl">
                        <div className="absolute -inset-4 bg-stone-100 rounded-full blur-xl opacity-50"></div>
                        <img 
                        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop" 
                        alt="Global Network Connections" 
                        className="relative w-full h-64 md:h-96 object-cover rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border-4 border-white"
                        referrerPolicy="no-referrer"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl">
                            <p className="text-white/90 text-sm font-mono">Figure 4.1: The fragmented digital landscape.</p>
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto mb-16">
                     {reportData.sections[4].trends?.map((trend, idx) => (
                        <div key={idx} className="bg-stone-50 p-8 rounded-xl border border-stone-200 text-center">
                            <div className="text-stone-400 font-serif text-xl mb-4">Trend {trend.id}</div>
                            <h3 className="font-bold text-2xl mb-4 text-stone-900">{trend.title}</h3>
                            <p className="text-stone-600 leading-relaxed">{trend.content}</p>
                        </div>
                    ))}
                </div>

                {/* Interactive Scenario: Global Regulation Chessboard */}
                <GlobalChessboard />
            </div>
        </section>
      </main>

      <footer className="bg-stone-950 text-stone-500 py-12 border-t border-stone-900">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                <div>
                    <div className="text-white font-serif font-bold text-2xl mb-4">dentsu</div>
                    <p className="text-sm">Innovating to Impact.</p>
                </div>
                <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Report</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Download PDF</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Press Release</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Connect</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Twitter / X</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Cookie Settings</a></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-stone-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
                <p>&copy; 2025 dentsu. All rights reserved.</p>
                <p>Designed by Academic Web Orchestrator.</p>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
