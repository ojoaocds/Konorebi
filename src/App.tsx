/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  X, 
  Instagram, 
  Phone, 
  MapPin, 
  Clock, 
  ArrowRight, 
  UtensilsCrossed, 
  DoorOpen, 
  GlassWater,
  ChevronDown
} from "lucide-react";
import { useState, useEffect } from "react";
import { 
  RESTAURANT_NAME, 
  NAVIGATION, 
  MENU_ITEMS, 
  INGREDIENTS, 
  EXPERIENCES, 
  TESTIMONIALS 
} from "./constants";
import { Section, SectionTitle, Button } from "./components/UI";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const iconMap: Record<string, any> = {
    UtensilsCrossed,
    DoorOpen,
    GlassWater
  };

  return (
    <div className="min-h-screen selection:bg-gold/30 selection:text-imperial-red">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
          scrolled ? "bg-zen-white/95 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="relative">
              <span className="text-2xl md:text-3xl font-serif font-bold tracking-tighter text-zen-black">
                {RESTAURANT_NAME.pt}
              </span>
              <span className="absolute -top-4 -right-8 text-xs font-jp text-gold opacity-60 group-hover:opacity-100 transition-opacity">
                {RESTAURANT_NAME.jp}
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {NAVIGATION.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className="group relative py-2 text-xs uppercase tracking-[0.2em] text-zen-black/70 hover:text-zen-black transition-colors"
              >
                <span className="mr-2 opacity-0 group-hover:opacity-40 transition-opacity font-jp">
                  {item.jp}
                </span>
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
            <Button variant="outline" className="!px-6 !py-2 !text-[10px]" href="#reservas">
              Reservar
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-zen-black"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-zen-white flex flex-col items-center justify-center p-12 lg:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              {NAVIGATION.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-serif hover:text-gold transition-colors flex flex-col items-center"
                >
                  <span className="text-sm font-jp text-gold/60 mb-1">{item.jp}</span>
                  {item.name}
                </a>
              ))}
              <Button variant="primary" className="mt-4" href="#reservas" onClick={() => setIsMenuOpen(false)}>
                Reservar Mesa
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-zen-black">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&q=80&w=1920" 
            alt="Sushi Chef Preparation"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-zen-black/40 via-transparent to-zen-black/60" />

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <span className="block font-jp text-5xl md:text-8xl text-white/20 mb-6 tracking-[0.5em]">
              本物の日本料理
            </span>
            <h1 className="text-4xl md:text-7xl lg:text-8xl text-white font-serif mb-8 tracking-tight">
              A Essência do <span className="italic text-gold">Japão</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl font-elegant italic max-w-2xl mx-auto mb-12 tracking-wide">
              Uma jornada gastronômica contemplativa através das tradições milenares e ingredientes mais nobres do arquipélago.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button variant="primary" href="#reservas">
                Reservar Experiência
              </Button>
              <Button variant="outline" className="!text-white !border-white/30 hover:!bg-white hover:!text-zen-black" href="#menu">
                Ver Menu Omakase
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown size={20} />
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <Section id="experiencia" className="washi-texture">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <SectionTitle 
              jp="一期一会"
              title="A Arte da Gastronomia"
              subtitle="Ichi-go ichi-e: Um encontro, uma oportunidade única na vida."
            />
            <div className="space-y-6 text-zen-black/70 leading-relaxed text-lg font-light">
              <p>
                No Komorebi, acreditamos que cada refeição é uma cerimônia. O termo que nos dá nome refere-se à luz do sol que filtra através das folhas das árvores — um momento efêmero, belo e irrepetível.
              </p>
              <p>
                Nossa filosofia wabi-sabi celebra a beleza da imperfeição e a profundidade da simplicidade. Cada prato é concebido para honrar o ingrediente em seu estado mais puro, utilizando técnicas que atravessaram gerações de mestres no Japão.
              </p>
              <p>
                Do arroz Niigata polido com precisão ao peixe selecionado manualmente em Toyosu, cada detalhe é uma expressão de gratidão à natureza e ao momento presente.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-6">
              <div className="w-16 h-16 rounded-full border border-gold/30 flex items-center justify-center">
                <span className="font-jp text-gold text-2xl">心</span>
              </div>
              <p className="font-serif italic text-xl text-zen-black/80">
                "Cozinhamos com o coração, servimos com a alma."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800" 
                alt="Chef at Work"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-gold p-8 hidden md:block">
              <span className="japanese-vertical font-jp text-white text-3xl tracking-[0.5em]">
                静寂の美
              </span>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Omakase Menu Section */}
      <Section id="menu" dark className="seigaiha-pattern">
        <SectionTitle 
          centered 
          dark
          jp="おまかせ"
          title="Menu Omakase"
          subtitle="Uma jornada de sabores curada pessoalmente pelo nosso Chef, respeitando a sazonalidade dos melhores ingredientes."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group bg-white/5 border border-white/10 p-4 rounded-sm hover:border-gold/50 transition-all duration-700"
            >
              <div className="aspect-square overflow-hidden mb-6 relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="bg-imperial-red text-[8px] text-white px-2 py-1 uppercase tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-serif text-white group-hover:text-gold transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-xs font-jp text-gold/60">{item.jp}</span>
                </div>
                <span className="text-gold font-medium">{item.price}</span>
              </div>
              <p className="text-white/50 text-sm font-light leading-relaxed mt-4">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-white/40 text-sm italic mb-8">
            * Os pratos podem variar diariamente conforme a disponibilidade dos ingredientes mais frescos.
          </p>
          <Button variant="outline" className="!text-white !border-white/20 hover:!border-gold">
            Ver Menu Completo (PDF)
          </Button>
        </div>
      </Section>

      {/* Ingredients Section */}
      <Section className="bg-zen-creme">
        <SectionTitle 
          centered
          jp="素材の誇り"
          title="Do Japão à Sua Mesa"
          subtitle="A autenticidade começa na origem. Selecionamos apenas o que há de mais nobre no arquipélago japonês."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
          {INGREDIENTS.map((ing, index) => (
            <motion.div
              key={ing.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="aspect-square rounded-full overflow-hidden mb-8 border-2 border-transparent group-hover:border-gold transition-all duration-700 p-2">
                <img 
                  src={ing.image} 
                  alt={ing.name}
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2 block">{ing.origin}</span>
              <h4 className="text-xl font-serif mb-1">{ing.name}</h4>
              <span className="text-xs font-jp text-zen-black/40 block mb-4">{ing.jp}</span>
              <p className="text-sm text-zen-black/60 font-light px-4">{ing.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Chef Section */}
      <Section id="chef" className="overflow-visible">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="order-2 lg:order-1"
          >
            <span className="text-gold font-jp text-4xl mb-4 block">料理長</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Mestre Kenji Sato</h2>
            <div className="space-y-6 text-zen-black/70 text-lg font-light">
              <p>
                Com mais de 25 anos de experiência, o Chef Kenji Sato iniciou sua jornada nos mercados de peixe de Osaka, onde aprendeu a ler a alma de cada ingrediente.
              </p>
              <p>
                Após uma década refinando sua técnica em restaurantes com estrelas Michelin em Tóquio, Sato-san traz para o Komorebi uma visão que une o rigor técnico à sensibilidade artística.
              </p>
              <p className="italic font-elegant text-xl text-zen-black/90 pt-4 border-t border-gold/20">
                "Meu objetivo não é apenas alimentar, mas criar um momento de silêncio e apreciação em meio ao caos do mundo moderno."
              </p>
            </div>
            <div className="mt-12">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Hanko_seal.svg/1200px-Hanko_seal.svg.png" 
                alt="Chef Seal"
                className="w-16 h-16 opacity-80"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-2xl relative z-10">
              <img 
                src="https://storage.googleapis.com/static-content-001/67ba0817-274e-8001-945b-7b0899661414/67ba0817-274e-8001-945b-7b0899661414.png" 
                alt="Mestre Kenji Sato em ação"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-zen-creme -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 border border-gold/20 -z-10" />
          </motion.div>
        </div>
      </Section>

      {/* Experiences Section */}
      <Section className="bg-zen-black text-zen-white">
        <SectionTitle 
          centered 
          dark
          jp="特別な体験"
          title="Experiências Exclusivas"
          subtitle="Momentos desenhados para elevar seus sentidos e criar memórias eternas."
        />

        <div className="grid md:grid-cols-3 gap-12">
          {EXPERIENCES.map((exp, index) => {
            const Icon = iconMap[exp.icon];
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="text-center group"
              >
                <div className="aspect-video overflow-hidden mb-8 rounded-sm relative">
                  <img 
                    src={exp.image} 
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-zen-black/20 group-hover:bg-transparent transition-colors duration-700" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-gold group-hover:scale-110 transition-all duration-700">
                    <Icon className="text-white group-hover:text-zen-black transition-colors" size={24} />
                  </div>
                </div>
                <h3 className="text-2xl font-serif mb-2">{exp.title}</h3>
                <span className="text-xs font-jp text-gold/60 block mb-6">{exp.jp}</span>
                <p className="text-white/50 font-light leading-relaxed mb-8">
                  {exp.description}
                </p>
                <a href="#reservas" className="text-gold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:gap-4 transition-all">
                  Saber mais <ArrowRight size={14} />
                </a>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* Gallery Section */}
      <Section id="ambiente">
        <SectionTitle 
          jp="空間"
          title="O Refúgio Zen"
          subtitle="Um ambiente projetado para o silêncio, a contemplação e a apreciação da beleza minimalista."
        />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="col-span-2 row-span-2 aspect-square md:aspect-auto overflow-hidden rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" 
              alt="Interior 1" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600" 
              alt="Interior 2" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&q=80&w=600" 
              alt="Interior 3" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="col-span-2 aspect-[2/1] overflow-hidden rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1493932484895-752d1471dff5?auto=format&fit=crop&q=80&w=1200" 
              alt="Interior 4" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-zen-creme">
        <div className="max-w-4xl mx-auto">
          <SectionTitle 
            centered
            jp="お客様の声"
            title="Experiências Inesquecíveis"
          />
          
          <div className="grid gap-12">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative p-12 bg-white shadow-sm border-l-4 border-gold"
              >
                <span className="absolute top-4 left-4 text-6xl text-gold/10 font-serif">「</span>
                <p className="text-xl md:text-2xl font-elegant italic text-zen-black/80 mb-8 leading-relaxed">
                  {t.text}
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-serif text-lg">{t.name}</span>
                  <span className="text-xs uppercase tracking-widest text-zen-black/40">{t.date}</span>
                </div>
                <span className="absolute bottom-4 right-4 text-6xl text-gold/10 font-serif">」</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Reservations Section */}
      <Section id="reservas" className="bg-imperial-red text-white">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-gold-light font-jp text-4xl mb-4 block">ご予約</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8">Reserve Sua Experiência</h2>
            <p className="text-white/80 text-xl font-light mb-12 leading-relaxed">
              Devido à natureza exclusiva de nossa cozinha e ao número limitado de lugares no balcão, recomendamos reservas com pelo menos 15 dias de antecedência.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-gold-light" />
                </div>
                <div>
                  <h4 className="text-gold-light uppercase tracking-widest text-xs mb-1">Reservas por Telefone</h4>
                  <p className="text-2xl font-serif">+55 (11) 98765-4321</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-gold-light" />
                </div>
                <div>
                  <h4 className="text-gold-light uppercase tracking-widest text-xs mb-1">Horário de Atendimento</h4>
                  <p className="text-lg font-light">Terça a Sábado: 19h às 23h30</p>
                  <p className="text-lg font-light">Domingo: 12h às 16h</p>
                </div>
              </div>
            </div>

            <div className="mt-16 flex flex-col sm:flex-row gap-6">
              <Button variant="secondary" className="!bg-gold !text-zen-black hover:!bg-white">
                Reservar via WhatsApp
              </Button>
              <Button variant="outline" className="!border-white/30 !text-white hover:!bg-white hover:!text-imperial-red">
                Enviar E-mail
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="bg-white p-10 md:p-16 text-zen-black rounded-sm shadow-2xl"
          >
            <h3 className="text-3xl font-serif mb-8 text-center">Solicitar Reserva</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zen-black/40">Nome Completo</label>
                  <input type="text" className="w-full border-b border-zen-black/10 py-2 focus:border-gold outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zen-black/40">E-mail</label>
                  <input type="email" className="w-full border-b border-zen-black/10 py-2 focus:border-gold outline-none transition-colors" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zen-black/40">Data Desejada</label>
                  <input type="date" className="w-full border-b border-zen-black/10 py-2 focus:border-gold outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zen-black/40">Pessoas</label>
                  <select className="w-full border-b border-zen-black/10 py-2 focus:border-gold outline-none transition-colors bg-transparent">
                    <option>1 Pessoa</option>
                    <option>2 Pessoas</option>
                    <option>3 Pessoas</option>
                    <option>4 Pessoas</option>
                    <option>5+ Pessoas</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zen-black/40">Experiência</label>
                <select className="w-full border-b border-zen-black/10 py-2 focus:border-gold outline-none transition-colors bg-transparent">
                  <option>Omakase no Balcão</option>
                  <option>Sala Privativa</option>
                  <option>Degustação de Sake</option>
                </select>
              </div>
              <div className="pt-6">
                <Button variant="primary" className="w-full">
                  Verificar Disponibilidade
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </Section>

      {/* Contact & Map */}
      <Section className="!py-0">
        <div className="grid lg:grid-cols-2">
          <div className="py-24 md:py-32 pr-12">
            <SectionTitle 
              jp="アクセス"
              title="Localização"
            />
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <MapPin className="text-gold shrink-0" size={24} />
                <div>
                  <p className="text-xl font-serif mb-2">Alameda Santos, 1234</p>
                  <p className="text-zen-black/60 font-light">Jardins, São Paulo - SP</p>
                  <p className="text-zen-black/60 font-light">CEP: 01418-100</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <Instagram className="text-gold shrink-0" size={24} />
                <div>
                  <p className="text-xl font-serif mb-2">@komorebi_sushi</p>
                  <p className="text-zen-black/60 font-light">Siga nossa jornada diária e bastidores.</p>
                </div>
              </div>
              <Button variant="outline" className="mt-8">
                Abrir no Google Maps
              </Button>
            </div>
          </div>
          <div className="h-[400px] lg:h-auto bg-zen-creme relative overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
              alt="Map Placeholder"
              className="w-full h-full object-cover grayscale opacity-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-imperial-red rounded-full flex items-center justify-center animate-pulse">
                <div className="w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-zen-black text-white py-20 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="relative inline-block mb-8">
                <span className="text-3xl font-serif font-bold tracking-tighter">
                  {RESTAURANT_NAME.pt}
                </span>
                <span className="absolute -top-4 -right-8 text-xs font-jp text-gold opacity-60">
                  {RESTAURANT_NAME.jp}
                </span>
              </div>
              <p className="text-white/40 font-light max-w-sm leading-relaxed">
                Preservando a alma da culinária japonesa através do minimalismo, respeito aos ingredientes e hospitalidade Omotenashi.
              </p>
            </div>
            
            <div>
              <h4 className="text-gold uppercase tracking-[0.2em] text-[10px] mb-8">Navegação</h4>
              <ul className="space-y-4">
                {NAVIGATION.map(item => (
                  <li key={item.name}>
                    <a href={item.href} className="text-white/60 hover:text-white transition-colors text-sm font-light">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-gold uppercase tracking-[0.2em] text-[10px] mb-8">Social</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-light">Instagram</a></li>
                <li><a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-light">Facebook</a></li>
                <li><a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-light">TripAdvisor</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4 text-white/20">
              <span className="font-jp text-2xl">木漏れ日</span>
              <span className="h-px w-12 bg-white/10" />
              <p className="text-[10px] uppercase tracking-widest">
                © 2024 Komorebi. Todos os direitos reservados.
              </p>
            </div>
            <p className="text-white/20 text-[10px] uppercase tracking-widest">
              Desenvolvido com <span className="text-imperial-red">心</span> (Kokoro)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
