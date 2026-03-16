/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Rocket, 
  MessageCircle, 
  ShieldCheck, 
  Search, 
  Zap, 
  Clock, 
  CheckCircle2, 
  Smartphone, 
  ArrowRight,
  ChevronRight,
  Globe,
  Users,
  Star,
  Send,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';

const WHATSAPP_NUMBER = "5521969033301";
const WHATSAPP_MESSAGE = "quero meu site";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <Rocket className="w-8 h-8 text-blue-400" />
          <span className="text-xl font-bold tracking-tight text-white uppercase">ROCKET SELLS</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#beneficios" className="hover:text-blue-400 transition-colors">Benefícios</a>
          <a href="#depoimentos" className="hover:text-blue-400 transition-colors">Depoimentos</a>
          <a href="#contato" className="hover:text-blue-400 transition-colors">Contato</a>
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-all shadow-sm flex items-center gap-2"
          >
            Falar no WhatsApp
          </a>
        </div>
        <div className="md:hidden">
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400"
          >
            <MessageCircle className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-20 px-4 overflow-hidden bg-slate-950">
    <div className="max-w-7xl mx-auto text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-800/50">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Presença Digital de Alto Impacto
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6 max-w-4xl mx-auto">
          Tenha um site profissional que <span className="text-blue-500">atrai clientes</span> todos os dias
        </h1>
        <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
          Hoje, as pessoas pesquisam no Google antes de contratar. Se sua empresa não está online, você está perdendo vendas para a concorrência.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#contato"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 hover:scale-[1.02] transition-all shadow-lg shadow-blue-900/20"
          >
            QUERO MEU SITE AGORA
            <ArrowRight className="w-5 h-5" />
          </a>
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all border border-slate-800"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            WhatsApp
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm hover:border-blue-500/30 transition-all group">
    <div className="w-12 h-12 bg-blue-900/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6 text-blue-400" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{description}</p>
  </div>
);

const Features = () => (
  <section id="beneficios" className="py-24 bg-slate-950 border-y border-white/5">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Por que sua empresa precisa de um site?</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Não é apenas ter uma página, é ter uma ferramenta de vendas poderosa.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <FeatureCard 
          icon={ShieldCheck}
          title="Mais Credibilidade"
          description="Empresas com site profissional transmitem muito mais confiança para quem pesquisa."
        />
        <FeatureCard 
          icon={Search}
          title="Encontrado no Google"
          description="Seja visto por pessoas que estão procurando exatamente pelo seu serviço agora."
        />
        <FeatureCard 
          icon={Zap}
          title="Atendimento Rápido"
          description="Integração direta ao WhatsApp: o cliente entra em contato com apenas um clique."
        />
        <FeatureCard 
          icon={Clock}
          title="Vendas 24 Horas"
          description="Seu site funciona como um vendedor online disponível todos os dias, a qualquer hora."
        />
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const testimonials = [
    {
      name: "Dr. Ricardo Santos",
      business: "Advocacia Santos & Associados",
      text: "A Rocket Sells transformou nossa presença digital. O site é elegante e o botão do WhatsApp nos traz leads qualificados todos os dias.",
      stars: 5
    },
    {
      name: "Dra. Juliana Lima",
      business: "Clínica Sorriso Real",
      text: "Excelente trabalho! O site é rápido e os pacientes elogiam a facilidade de agendamento pelo WhatsApp. Recomendo muito.",
      stars: 5
    },
    {
      name: "Marcos Oliveira",
      business: "M.O. Contabilidade",
      text: "Precisávamos de algo profissional e direto. A Rocket Sells entregou exatamente o que precisávamos para crescer no Google.",
      stars: 5
    }
  ];

  return (
    <section id="depoimentos" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">O que nossos clientes dizem</h2>
          <p className="text-slate-400">Resultados reais para negócios que decidiram crescer.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="p-8 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="flex gap-1 mb-4">
                {[...Array(t.stars)].map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-slate-300 italic mb-6 leading-relaxed">"{t.text}"</p>
              <div>
                <p className="font-bold text-white">{t.name}</p>
                <p className="text-sm text-blue-400">{t.business}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', businessType: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contato" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-white mb-6">Pronto para decolar seu negócio?</h2>
          <p className="text-lg text-slate-400 mb-8">
            Preencha o formulário e nossa equipe entrará em contato para planejar o seu novo site profissional.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-blue-400" />
              <span>Consultoria gratuita inicial</span>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-blue-400" />
              <span>Prazo de entrega recorde</span>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-blue-400" />
              <span>Suporte especializado</span>
            </div>
          </div>
        </div>
        
        <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 shadow-2xl">
          {status === 'success' ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Solicitação Enviada!</h3>
              <p className="text-slate-400 mb-6">Obrigado pelo interesse. Entraremos em contato em breve.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="text-blue-400 font-bold hover:underline"
              >
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Seu nome"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">E-mail</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="exemplo@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">WhatsApp</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Tipo de Negócio</label>
                <select 
                  required
                  value={formData.businessType}
                  onChange={e => setFormData({...formData, businessType: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="advocacia">Advocacia</option>
                  <option value="clinica">Clínica / Saúde</option>
                  <option value="contabilidade">Contabilidade</option>
                  <option value="servicos">Empresa de Serviços</option>
                  <option value="local">Negócio Local</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    SOLICITAR MEU SITE
                  </>
                )}
              </button>
              {status === 'error' && (
                <p className="text-red-400 text-sm text-center">Ocorreu um erro. Tente novamente.</p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 bg-slate-950 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <Rocket className="w-6 h-6 text-blue-400" />
        <span className="text-lg font-bold tracking-tight text-white uppercase">ROCKET SELLS</span>
      </div>
      <p className="text-slate-500 text-sm">© 2026 Rocket Sells. Todos os direitos reservados.</p>
      <div className="flex gap-6">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-blue-500/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
