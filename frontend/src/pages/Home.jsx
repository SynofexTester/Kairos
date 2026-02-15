import React, { useState, useEffect, useRef } from 'react';
import { mockData } from '../mock';
import { Brain, Zap, Database, MessageSquare, Target, ArrowRight, CheckCircle, Cpu, Globe, Clock, TrendingUp, Users, BarChart3, Bot, Network, Activity, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const Home = () => {
  const [activeDemo, setActiveDemo] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = mockData.hero.tagline;

  // Typing effect for tagline
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [fullText]);

  // Cursor blink effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const capabilityIcons = {
    0: Brain,
    1: Activity,
    2: Zap,
    3: BarChart3,
    4: MessageSquare
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 text-white overflow-hidden">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-20"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-blue-400 rounded-full animate-pulse opacity-30"></div>
        <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-cyan-300 rounded-full animate-ping opacity-20" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-blue-300 rounded-full animate-pulse opacity-20" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-blue-900/20 transition-all duration-300">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <Bot className="w-8 h-8 text-cyan-400 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            <span className="text-xl font-bold transition-colors duration-300 group-hover:text-cyan-400">KAIROS</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-110">About</a>
            <a href="#capabilities" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-110">Capabilities</a>
            <a href="#demo" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-110">Demo</a>
            <a href="#use-cases" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-110">Use Cases</a>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50">
              Contact
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-animate id="hero-text" className={`space-y-6 transition-all duration-1000 ${isVisible['hero-text'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Badge className="bg-blue-600/20 text-cyan-400 border-cyan-400/30 px-4 py-1 animate-pulse">
                {mockData.hero.poweredBy}
              </Badge>
              <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
                I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 animate-gradient-x">KAIROS</span>
              </h1>
              <p className="text-2xl text-gray-300 font-light">
                {mockData.hero.fullName}
              </p>
              <p className="text-xl text-cyan-400 italic h-8 flex items-center">
                {typedText}
                {showCursor && <span className="inline-block w-0.5 h-6 bg-cyan-400 ml-1"></span>}
              </p>
              <div className="flex gap-4 pt-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white group transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/50">
                  Explore Capabilities
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
                <Button size="lg" variant="outline" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/30">
                  View Demo
                </Button>
              </div>
            </div>
            <div data-animate id="hero-image" className={`relative transition-all duration-1000 delay-300 ${isVisible['hero-image'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="relative rounded-2xl overflow-hidden group">
                <img 
                  src={mockData.hero.image} 
                  alt="KAIROS AI" 
                  className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-blue-600/20 group-hover:bg-blue-600/10 transition-all duration-500"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-blue-600 rounded-xl p-6 shadow-2xl animate-float">
                <Network className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-slate-900/50 relative">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-animate id="about-image" className={`relative transition-all duration-1000 ${isVisible['about-image'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="relative rounded-2xl overflow-hidden group">
                <img 
                  src={mockData.about.image} 
                  alt="Neural Network" 
                  className="rounded-2xl w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-600/20 rounded-2xl group-hover:bg-blue-600/10 transition-all duration-500"></div>
              </div>
            </div>
            <div data-animate id="about-text" className={`space-y-6 transition-all duration-1000 delay-200 ${isVisible['about-text'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <h2 className="text-4xl font-bold">About KAIROS</h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                {mockData.about.description}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-900/30 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/20 group cursor-pointer">
                  <Globe className="w-8 h-8 text-cyan-400 mb-2 group-hover:rotate-12 transition-transform duration-300" />
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-sm text-gray-400">Languages</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-blue-900/30 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/20 group cursor-pointer">
                  <Clock className="w-8 h-8 text-cyan-400 mb-2 group-hover:rotate-12 transition-transform duration-300" />
                  <div className="text-2xl font-bold">&lt;10ms</div>
                  <div className="text-sm text-gray-400">Response Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="py-20 px-6">
        <div className="container mx-auto">
          <div data-animate id="capabilities-header" className={`text-center mb-16 transition-all duration-1000 ${isVisible['capabilities-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl font-bold mb-4">Core Capabilities</h2>
            <p className="text-gray-400 text-lg">Advanced features that power intelligent operations</p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {mockData.capabilities.map((capability, index) => {
              const Icon = capabilityIcons[index];
              return (
                <Card 
                  key={capability.id} 
                  data-animate 
                  id={`capability-${index}`}
                  className={`bg-slate-800/50 border-blue-900/30 hover:border-cyan-400/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-cyan-400/30 cursor-pointer group ${isVisible[`capability-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600/40 transition-all duration-300 group-hover:scale-110">
                      <Icon className="w-6 h-6 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <CardTitle className="text-white text-lg group-hover:text-cyan-400 transition-colors duration-300">{capability.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-400">{capability.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto">
          <div data-animate id="what-header" className={`text-center mb-16 transition-all duration-1000 ${isVisible['what-header'] ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-4xl font-bold mb-4">{mockData.whatIDo.title}</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">{mockData.whatIDo.description}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {mockData.whatIDo.features.map((feature, index) => (
              <div 
                key={feature.id}
                data-animate 
                id={`feature-${index}`}
                className={`bg-gradient-to-br from-blue-900/30 to-slate-800/30 rounded-xl p-8 border border-blue-900/30 transition-all duration-1000 hover:border-cyan-400/50 hover:scale-105 hover:shadow-xl hover:shadow-cyan-400/20 cursor-pointer group ${isVisible[`feature-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-12 h-12 bg-cyan-400/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-400/20 transition-all duration-300">
                  <Sparkles className="w-6 h-6 text-cyan-400 group-hover:rotate-180 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors duration-300">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Interaction Demo */}
      <section id="demo" className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div data-animate id="demo-header" className={`text-center mb-12 transition-all duration-1000 ${isVisible['demo-header'] ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-4xl font-bold mb-4">{mockData.liveDemo.title}</h2>
            <p className="text-gray-400">{mockData.liveDemo.subtitle}</p>
          </div>
          
          <Tabs value={activeDemo.toString()} onValueChange={(v) => setActiveDemo(parseInt(v))} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 mb-8">
              {mockData.liveDemo.capabilities.map((cap, idx) => (
                <TabsTrigger 
                  key={cap.id} 
                  value={idx.toString()}
                  className="data-[state=active]:bg-blue-600 data-[state=active]:text-white transition-all duration-300 data-[state=active]:scale-105"
                >
                  {cap.label}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {mockData.liveDemo.capabilities.map((cap, idx) => (
              <TabsContent key={cap.id} value={idx.toString()} className="space-y-6 animate-in fade-in-50 duration-500">
                <Card className="bg-slate-800/50 border-blue-900/30 hover:border-cyan-400/30 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-cyan-400 text-sm font-mono">INPUT</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg text-gray-300">{cap.example}</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-blue-900/40 to-slate-800/40 border-cyan-400/30 hover:shadow-lg hover:shadow-cyan-400/20 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-cyan-400 text-sm font-mono flex items-center gap-2">
                      <Bot className="w-4 h-4 animate-pulse" />
                      KAIROS RESPONSE
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg text-white leading-relaxed">{cap.response}</p>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Core System */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl">
          <div data-animate id="core-header" className={`text-center mb-12 transition-all duration-1000 ${isVisible['core-header'] ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-4xl font-bold mb-4">{mockData.coreSystem.title}</h2>
            <p className="text-gray-300 text-lg">{mockData.coreSystem.description}</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {mockData.coreSystem.specs.map((spec, idx) => (
              <Card 
                key={idx}
                data-animate 
                id={`spec-${idx}`}
                className={`bg-slate-800/50 border-blue-900/30 transition-all duration-1000 hover:scale-105 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-400/20 cursor-pointer ${isVisible[`spec-${idx}`] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <CardHeader>
                  <CardDescription className="text-gray-400">{spec.label}</CardDescription>
                  <CardTitle className="text-cyan-400 text-2xl">{spec.value}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20 px-6">
        <div className="container mx-auto">
          <div data-animate id="usecases-header" className={`text-center mb-16 transition-all duration-1000 ${isVisible['usecases-header'] ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-4xl font-bold mb-4">Use Cases</h2>
            <p className="text-gray-400 text-lg">Real-world applications of KAIROS intelligence</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {mockData.useCases.map((useCase, idx) => (
              <Card 
                key={useCase.id}
                data-animate 
                id={`usecase-${idx}`}
                className={`bg-slate-800/50 border-blue-900/30 overflow-hidden hover:border-cyan-400/50 transition-all duration-1000 hover:-translate-y-3 hover:shadow-2xl hover:shadow-cyan-400/30 group cursor-pointer ${isVisible[`usecase-${idx}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="h-48 overflow-hidden">
                  <img src={useCase.image} alt={useCase.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125" />
                </div>
                <CardHeader>
                  <CardTitle className="text-white text-xl group-hover:text-cyan-400 transition-colors duration-300">{useCase.title}</CardTitle>
                  <CardDescription className="text-gray-400">{useCase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {useCase.benefits.map((benefit, bidx) => (
                      <div key={bidx} className="flex items-center gap-2 text-sm text-cyan-400 group-hover:translate-x-1 transition-transform duration-300" style={{ transitionDelay: `${bidx * 50}ms` }}>
                        <CheckCircle className="w-4 h-4 group-hover:scale-125 transition-transform duration-300" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* System Info */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl">
          <Card className="bg-gradient-to-br from-blue-900/30 to-slate-800/30 border-cyan-400/30">
            <CardHeader>
              <CardTitle className="text-3xl text-center">System Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-400">Engine</div>
                    <div className="text-xl font-bold text-cyan-400">{mockData.systemInfo.engine}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">System</div>
                    <div className="text-xl font-bold">{mockData.systemInfo.system}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Version</div>
                    <div className="text-xl font-bold">{mockData.systemInfo.version}</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-400">Last Update</div>
                    <div className="text-xl font-bold">{mockData.systemInfo.lastUpdate}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Architecture</div>
                    <div className="text-xl font-bold">{mockData.systemInfo.architecture}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Framework</div>
                    <div className="text-xl font-bold text-cyan-400">{mockData.systemInfo.framework}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact/Footer */}
      <footer className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-4xl font-bold animate-in fade-in-50 duration-700">Get in Touch</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto animate-in fade-in-50 duration-700 delay-200">{mockData.contact.description}</p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-blue-500/50 animate-in fade-in-50 duration-700 delay-300">
            Contact KAIROS
          </Button>
          
          <div className="pt-16 border-t border-blue-900/30 mt-16 animate-in fade-in-50 duration-700 delay-500">
            <p className="text-gray-400">
              KAIROS — Powered by <span className="text-cyan-400 font-bold">BOTVEE AI</span>
            </p>
            <p className="text-sm text-gray-500 mt-2">© 2025 KAIROS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;