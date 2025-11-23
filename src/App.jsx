import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Phone, MapPin, Instagram, 
  ChevronRight, ChevronLeft, Star, Hammer, 
  PaintBucket, Ruler, ExternalLink, CheckCircle,
  Loader2, Send, Check 
} from 'lucide-react';

/**
 * UTILIDADES Y DATOS MOCK
 */

// Nueva Paleta basada en el Logo: Negro, Rojo, Blanco
const colors = {
  accentRed: '#DC2626', // Rojo intenso para llamadas a la acción
  darkBg: '#000000',    // Negro puro
  cardBg: '#18181b',    // Zinc 900 (gris muy oscuro)
  textLight: '#FFFFFF', 
  textMuted: '#9CA3AF', // Gray 400
};

const categories = ["Todos", "Interiores", "Exteriores", "Baños", "Cocinas", "Comercial"];

// IMÁGENES NUEVAS Y VERIFICADAS
const projectsData = [
  {
    id: 1,
    title: "Remodelación Penthouse Brickell",
    category: "Interiores",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
    description: "Renovación completa de pisos y acabados de lujo para cliente VIP.",
    details: "Instalación de mármol italiano, iluminación LED integrada y domótica."
  },
  {
    id: 2,
    title: "Oasis Exterior en Coral Gables",
    category: "Exteriores",
    image: "https://images.unsplash.com/photo-1499955085172-a104c9463ece?auto=format&fit=crop&q=80&w=800",
    description: "Diseño y construcción de deck de madera teca y pérgola moderna.",
    details: "Tratamiento de madera para clima húmedo, sistema de drenaje oculto."
  },
  {
    id: 3,
    title: "Master Bath Spa",
    category: "Baños",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800",
    description: "Transformación de baño principal en un spa privado.",
    details: "Grifería dorada cepillada, ducha de vapor y bañera exenta."
  },
  {
    id: 4,
    title: "Cocina Chef Moderno",
    category: "Cocinas",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=80&w=800",
    description: "Cocina concepto abierto con isla de cuarzo cascada.",
    details: "Gabinetes custom made, electrodomésticos empotrados."
  },
  {
    id: 5,
    title: "Renovación Local Comercial",
    category: "Comercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    description: "Oficinas modernas en Downtown Miami.",
    details: "Paredes de vidrio, pisos de concreto pulido industrial."
  },
  {
    id: 6,
    title: "Fachada Minimalista",
    category: "Exteriores",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    description: "Pintura y texturizado exterior.",
    details: "Pintura elastomérica de alta durabilidad contra huracanes."
  },
  {
    id: 7,
    title: "Walk-in Closet de Lujo",
    category: "Interiores",
    image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&q=80&w=800",
    description: "Diseño de armario a medida.",
    details: "Iluminación en estanterías, isla central para accesorios."
  },
  {
    id: 8,
    title: "Baño de Visitas",
    category: "Baños",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=800",
    description: "Maximización de espacio pequeño con alto impacto.",
    details: "Papel tapiz texturizado, espejo retroiluminado."
  },
];

/**
 * COMPONENTE: CANVAS BACKGROUND
 */
const CanvasBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const particles = [];
    const particleCount = window.innerWidth < 768 ? 35 : 90;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        ctx.fillStyle = colors.accentRed; 
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Fondo oscuro degradado sutil
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#000000'); // Negro puro
      gradient.addColorStop(1, '#18181b'); // Zinc 900
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        particle.update();
        
        // Dibujar partícula con opacidad reducida
        ctx.globalAlpha = 0.6;
        particle.draw();
        ctx.globalAlpha = 1.0;

        // Conectar partículas cercanas
        for (let j = index; j < particles.length; j++) {
          const dx = particles[j].x - particle.x;
          const dy = particles[j].y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            // Líneas rojas tenues
            ctx.strokeStyle = `rgba(220, 38, 38, ${0.15 - distance/1000})`; 
            ctx.lineWidth = 0.5;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />;
};

/**
 * COMPONENTE PRINCIPAL
 */
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Estado para el Portafolio
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const [selectedProject, setSelectedProject] = useState(null);

  // Estado para el formulario de contacto
  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'loading' | 'success'

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lógica de filtrado y paginación
  const filteredProjects = activeCategory === "Todos" 
    ? projectsData 
    : projectsData.filter(p => p.category === activeCategory);

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus('loading');
    
    // Simular envío de formulario
    setTimeout(() => {
      setFormStatus('success');
    }, 2000);
  };

  const LOGO_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPajAxuCFObstATRi7kqLBO_H5Y1HrNLoFww_ldQgkCQB9Aw5TFyKuJvbxJTCujOGqHiQ&usqp=CAU";

  return (
    <div className="font-sans bg-black text-zinc-100 min-h-screen selection:bg-red-600 selection:text-white">
      
      {/* NAVBAR */}
      {/* CORRECCIÓN APLICADA AQUÍ: Se añadió 'border-b' como base y se usa 'border-transparent' vs 'border-zinc-900' para evitar saltos visuales */}
      <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-black/95 backdrop-blur-md shadow-lg border-zinc-900 py-3' 
          : 'bg-transparent border-transparent py-6'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* LOGO */}
          <div className="flex items-center cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
             <img src={LOGO_URL} alt="TU HANDYMAN MIAMI" className="h-12 md:h-16 group-hover:scale-105 transition-transform rounded-full" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Servicios', 'Portafolio', 'Nosotros', 'Contacto'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium uppercase tracking-wider hover:text-red-500 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span>
              </button>
            ))}
            {/* CTA Principal en ROJO */}
            <a 
              href="https://wa.me/5491124952866" 
              target="_blank"
              className="px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all font-bold text-sm shadow-[0_0_15px_rgba(220,38,38,0.4)] hover:shadow-[0_0_25px_rgba(220,38,38,0.6)] transform hover:-translate-y-0.5"
            >
              SOLICITAR COTIZACIÓN
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-zinc-900 border-t border-zinc-800 p-6 flex flex-col gap-4 shadow-2xl">
            {['Servicios', 'Portafolio', 'Nosotros', 'Contacto'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-left text-lg py-2 border-b border-zinc-800 hover:text-red-500 font-medium"
              >
                {item}
              </button>
            ))}
            <a 
              href="tel:+5491124952866"
              className="bg-red-600 text-white py-3 rounded-lg text-center font-bold mt-4 shadow-lg"
            >
              Llamar Ahora
            </a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <CanvasBackground />
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-4 py-1 rounded-full border border-red-600/30 bg-red-600/10 backdrop-blur-sm animate-fade-in">
            <span className="text-red-500 text-xs md:text-sm font-bold tracking-widest uppercase">
              Servicio Premium en Miami & South Florida
            </span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 leading-tight tracking-tight">
            CONSTRUIMOS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700 filter drop-shadow-lg">
              EXCELENCIA
            </span>
          </h1>
          
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Transformamos espacios con precisión, fuerza y diseño. 
            Danny Bogady: Tu aliado experto para proyectos de alto nivel.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('portafolio')}
              className="px-8 py-4 bg-red-600 text-white rounded-lg font-bold text-lg hover:bg-red-700 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] flex items-center justify-center gap-2 group"
            >
              Ver Trabajos <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollToSection('contacto')}
              className="px-8 py-4 bg-zinc-900 border border-zinc-700 text-white rounded-lg font-bold text-lg hover:bg-zinc-800 hover:border-red-600/50 transition-all flex items-center justify-center gap-2"
            >
              Contactar <Phone className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* SERVICES SECTION CON PARALLAX */}
      <section 
        id="servicios" 
        className="py-24 relative bg-fixed bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1920')" }}
      >
        {/* Dark Overlay para legibilidad */}
        <div className="absolute inset-0 bg-zinc-950/90"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase tracking-tight">Nuestros Servicios</h2>
            <div className="w-24 h-1.5 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Hammer />, title: "Remodelación Total", desc: "Transformación completa de interiores con acabados de alta gama." },
              { icon: <PaintBucket />, title: "Pintura & Acabados", desc: "Técnicas modernas, estuco veneciano y texturizados exteriores." },
              { icon: <Ruler />, title: "Diseño & Planificación", desc: "Asesoría personalizada para optimizar espacios y presupuestos." },
            ].map((svc, idx) => (
              <div key={idx} className="group p-8 bg-black/80 backdrop-blur-sm rounded-2xl border border-zinc-800 hover:border-red-600/50 transition-all hover:shadow-2xl hover:shadow-red-900/10 hover:-translate-y-2">
                <div className="w-16 h-16 bg-zinc-900 rounded-xl flex items-center justify-center text-red-600 mb-6 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 shadow-lg">
                  {React.cloneElement(svc.icon, { size: 32 })}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{svc.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portafolio" className="py-24 bg-black relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 uppercase tracking-tight">Proyectos <span className="text-red-600">Realizados</span></h2>
              <p className="text-zinc-400 text-lg">Calidad visual y estructural garantizada.</p>
            </div>
            
            {/* Categorías Desktop */}
            <div className="hidden md:flex gap-2 bg-zinc-900/80 p-1.5 rounded-xl backdrop-blur-sm border border-zinc-800">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
                  className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                    activeCategory === cat 
                    ? 'bg-red-600 text-white shadow-lg' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            {/* Categorías Mobile */}
            <div className="md:hidden w-full">
              <select 
                className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded-lg focus:border-red-600 outline-none"
                value={activeCategory}
                onChange={(e) => { setActiveCategory(e.target.value); setCurrentPage(1); }}
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>

          {/* Grid de Proyectos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {currentProjects.map(project => (
              <div 
                key={project.id} 
                onClick={() => setSelectedProject(project)}
                className="group relative aspect-video overflow-hidden rounded-xl cursor-pointer border border-zinc-800 bg-zinc-900"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90"></div>
                
                <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 bg-red-600 text-white text-[10px] font-black tracking-widest uppercase mb-2 rounded-sm">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white flex items-center justify-between">
                    {project.title}
                    <ExternalLink className="w-5 h-5 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Paginación */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2">
              <button 
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-3 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => paginate(i + 1)}
                  className={`w-11 h-11 rounded-lg font-bold transition-all ${
                    currentPage === i + 1 
                    ? 'bg-red-600 text-white shadow-lg shadow-red-900/50' 
                    : 'border border-zinc-700 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button 
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-3 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION: INSTAGRAM SOCIAL PROOF */}
      <section id="nosotros" className="py-20 bg-zinc-900">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-white p-10 md:p-16 flex flex-col lg:flex-row items-center gap-12 shadow-2xl">
            {/* Decorative bg */}
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-zinc-100 to-zinc-300 z-0"></div>
            
            <div className="relative z-10 flex-1 text-black">
              <div className="flex items-center gap-2 mb-4">
                <Instagram className="w-8 h-8 text-red-600" />
                <span className="font-black tracking-wide text-lg">@TUHANDYMANMIAMI</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase leading-none">
                Síguenos en <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">Instagram</span>
              </h2>
              <p className="text-zinc-600 text-lg mb-8 font-medium max-w-lg">
                Únete a nuestra comunidad. Mira el "detrás de cámara" de nuestras obras y los resultados finales sin filtro.
              </p>
              <a 
                href="https://www.instagram.com/tuhandymanmiami/" 
                target="_blank"
                className="inline-block bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-red-600 transition-colors shadow-xl"
              >
                Ver Perfil Oficial
              </a>
            </div>
            
            {/* Grid de Fotos de Instagram */}
            <div className="relative z-10 w-full lg:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover rounded-xl rotate-2 hover:rotate-0 transition-transform duration-500 shadow-lg border-4 border-white" alt="Work 1" />
              <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover rounded-xl -rotate-2 hover:rotate-0 transition-transform duration-500 shadow-lg border-4 border-white mt-4" alt="Work 2" />
              <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover rounded-xl rotate-1 hover:rotate-0 transition-transform duration-500 shadow-lg border-4 border-white -mt-4" alt="Work 3" />
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover rounded-xl -rotate-1 hover:rotate-0 transition-transform duration-500 shadow-lg border-4 border-white" alt="Work 4" />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO CON FONDO ARREGLADO */}
      <section id="contacto" className="py-24 bg-black border-t border-zinc-900 relative overflow-hidden">
        {/* Fondo Marca de Agua */}
        <div 
          className="absolute inset-0 z-0 opacity-60 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=1920')" }}
        ></div>
        
        {/* Gradiente ajustado */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-black/60 to-black/40"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <div className="inline-block p-3 bg-red-600/10 rounded-xl mb-6">
                <Phone className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Hablemos de tu proyecto</h2>
              <p className="text-zinc-400 mb-10 text-lg leading-relaxed drop-shadow-md">
                ¿Listo para transformar tu espacio? Contáctanos hoy mismo para una consulta. 
                Atendemos en español e inglés.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="bg-zinc-900/90 p-4 rounded-full border border-zinc-800 group-hover:border-red-600 transition-colors backdrop-blur-sm">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-zinc-400 font-bold text-sm uppercase tracking-wider">Llámanos Directo</h4>
                    <a href="tel:+5491124952866" className="text-white text-2xl font-bold group-hover:text-red-500 transition-colors drop-shadow-sm">
                      +54 9 11 2495-2866
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="bg-zinc-900/90 p-4 rounded-full border border-zinc-800 backdrop-blur-sm">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-zinc-400 font-bold text-sm uppercase tracking-wider">Área de Servicio</h4>
                    <p className="text-white text-xl font-medium drop-shadow-sm">
                      Miami, Brickell, Coral Gables, <br /> Doral & South Florida.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulario con Estados de Carga y Éxito */}
            <div className="bg-zinc-900/90 p-8 md:p-10 rounded-3xl border border-zinc-800 shadow-2xl backdrop-blur-md relative overflow-hidden min-h-[500px] flex flex-col justify-center">
              
              {/* Mensaje de Éxito - Diseño Renovado y Limpio */}
              {formStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center animate-fade-in h-full py-4">
                  
                  <div className="relative mb-8">
                     {/* Halo de luz suave */}
                     <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full"></div>
                     <div className="relative w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20">
                        <Check className="w-12 h-12 text-green-500" strokeWidth={3} />
                     </div>
                  </div>

                  <h3 className="text-3xl font-bold text-white mb-6">¡Consulta Recibida!</h3>
                  
                  <p className="text-zinc-300 mb-8 text-lg leading-relaxed max-w-md">
                    El equipo de <span className="text-red-500 font-bold">Tu Handyman Miami</span> ha recibido tu solicitud correctamente. 
                    <br /><br />
                    Analizaremos tu proyecto y nos pondremos en contacto contigo a la brevedad para brindarte la mejor solución.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className={`transition-opacity duration-300 ${formStatus === 'loading' ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                  <h3 className="text-2xl font-bold text-white mb-8">Envíanos un Mensaje</h3>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Nombre Completo</label>
                      <input required type="text" className="w-full bg-black/50 border border-zinc-700 rounded-lg px-4 py-4 text-white focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all" placeholder="Ej. Roberto Martinez" />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Correo Electrónico</label>
                      <input required type="email" className="w-full bg-black/50 border border-zinc-700 rounded-lg px-4 py-4 text-white focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all" placeholder="tu@email.com" />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">Tu Mensaje</label>
                      <textarea required rows="4" className="w-full bg-black/50 border border-zinc-700 rounded-lg px-4 py-4 text-white focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all" placeholder="Estoy interesado en remodelar mi cocina..."></textarea>
                    </div>
                    
                    <button 
                      type="submit"
                      disabled={formStatus === 'loading'}
                      className="w-full bg-red-600 text-white font-bold py-5 rounded-xl hover:bg-red-700 transition-all shadow-lg hover:shadow-red-900/40 text-lg tracking-wide mt-4 flex items-center justify-center gap-2"
                    >
                      {formStatus === 'loading' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          ENVIANDO...
                        </>
                      ) : (
                        <>
                          ENVIAR CONSULTA
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-12 border-t border-zinc-900 text-center">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-between md:flex-row mb-8 pb-8 border-b border-zinc-900">
            <div className="flex items-center cursor-pointer mb-6 md:mb-0" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <img src={LOGO_URL} alt="TU HANDYMAN MIAMI" className="h-12 rounded-full hover:opacity-90 transition-all duration-500" />
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              {['Servicios', 'Portafolio', 'Nosotros', 'Contacto'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm font-bold uppercase tracking-wider text-zinc-500 hover:text-red-600 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-zinc-600 text-sm">
            <p>&copy; {new Date().getFullYear()} Danny Bogady - Tu Handyman Miami. Todos los derechos reservados.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
               <span className="hover:text-white cursor-pointer transition-colors">Política de Privacidad</span>
               <span className="hover:text-white cursor-pointer transition-colors">Términos de Uso</span>
            </div>
          </div>
        </div>
      </footer>

      {/* MODAL DE PROYECTO */}
      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={() => setSelectedProject(null)}>
          <div className="bg-zinc-900 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-zinc-800 flex flex-col md:flex-row" onClick={e => e.stopPropagation()}>
            
            <div className="w-full md:w-1/2 relative h-64 md:h-auto">
              <img src={selectedProject.image} className="w-full h-full object-cover" alt={selectedProject.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent md:hidden"></div>
            </div>

            <div className="w-full md:w-1/2 p-8 md:p-10 relative">
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white hover:bg-red-600 transition-colors z-10"
              >
                <X size={20} />
              </button>

              <div className="flex items-center justify-between mb-6">
                <span className="text-red-600 text-xs font-black uppercase tracking-widest border border-red-600/30 px-2 py-1 rounded">{selectedProject.category}</span>
                <div className="flex gap-1 text-red-600">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-4 leading-tight">{selectedProject.title}</h3>
              <p className="text-zinc-400 mb-8 text-lg leading-relaxed">{selectedProject.description}</p>
              
              <div className="bg-black p-6 rounded-xl border border-zinc-800 mb-8">
                <h4 className="text-white font-bold mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                  <CheckCircle size={16} className="text-red-600" /> Especificaciones
                </h4>
                <p className="text-zinc-500 text-sm">{selectedProject.details}</p>
              </div>

              <a 
                href={`https://wa.me/5491124952866?text=Hola, vi el proyecto ${selectedProject.title} en su web y me interesa algo similar.`}
                target="_blank"
                className="w-full block text-center bg-red-600 text-white font-bold py-4 rounded-lg hover:bg-red-700 transition-colors shadow-lg shadow-red-900/30"
              >
                COTIZAR PROYECTO SIMILAR
              </a>
            </div>
          </div>
        </div>
      )}

      {/* WHATSAPP FLOATING BUTTON */}
      <a 
        href="https://wa.me/5491124952866"
        target="_blank"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform z-40 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <Phone className="w-6 h-6" />
      </a>

    </div>
  );
}