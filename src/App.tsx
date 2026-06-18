import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Instagram, Youtube, Mail } from 'lucide-react';

const PillButton = ({ text, href }: { text: string; href?: string }) => (
  <a 
    href={href || "#"}
    className="inline-flex items-center justify-center space-x-3 bg-brand-gold text-[#161a25] rounded-full px-8 py-4 font-sans text-sm tracking-widest uppercase hover:bg-brand-light transition-all duration-300 transform hover:scale-105 shadow-[0_4px_20px_rgba(205,164,111,0.15)]"
  >
    <span className="font-semibold">{text}</span>
    <ArrowRight className="w-4 h-4" />
  </a>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-brand-blue text-slate-200">
      
      {/* SEÇÃO 1: Hero Section (Dobra Inicial) */}
      <section className="relative min-h-screen flex items-end pb-24 lg:pb-32 px-6 lg:px-16 pt-32 shrink-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.imgur.com/nbrodPl.jpeg" 
            alt="Fundo Profissional em HD" 
            className="w-full h-full object-cover object-[center_top] mix-blend-luminosity opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/90 via-brand-blue/50 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1600px] mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <div className="text-brand-gold font-sans text-[10px] uppercase tracking-[0.3em] font-semibold mb-6 flex items-center space-x-4">
              <span className="w-8 h-px bg-brand-gold"></span>
              <span>Rafael Nunes Advocacia</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] text-white mb-8">
              Atuação combativa na defesa da <span className="italic !font-light text-brand-gold">sua liberdade.</span>
            </h1>
            <p className="font-sans font-light text-slate-300 text-lg md:text-xl max-w-xl leading-relaxed mb-10">
              Estratégia jurídica implacável e artesanal para resolver litígios complexos nos Tribunais Superiores com máxima discrição.
            </p>
            <PillButton text="Agendar Reunião Confidencial" href="https://wa.me/5575998265336" />
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 2: Manifesto / Posicionamento */}
      <section className="py-32 md:py-48 px-6 lg:px-16 bg-[#07090c] relative border-t border-white/5">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="w-full lg:w-7/12 relative z-10">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="font-serif text-4xl md:text-5xl lg:text-[4.5rem] leading-[1.1] text-white"
            >
              "O detalhe invisível no processo é, frequentemente, o que garante a <span className="text-brand-gold italic">absolvição</span>."
            </motion.h2>
            <motion.div 
               initial={{ opacity: 0 }} 
               whileInView={{ opacity: 1 }} 
               viewport={{ once: true }} 
               transition={{ duration: 1, delay: 0.3 }}
               className="mt-12 pl-6 border-l border-brand-gold/30"
            >
              <p className="font-serif text-2xl text-white mb-1">Dr. Rafael Nunes</p>
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">Advogado Criminalista - OAB/BA 65.218</p>
            </motion.div>
          </div>
          <div className="w-full lg:w-5/12 flex lg:justify-end">
             <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2 }}
                className="w-full max-w-sm aspect-[4/5] relative group overflow-hidden"
             >
                <img src="https://i.imgur.com/ogRtN4k.jpeg" alt="Atuação em audiência" className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-105" />
                <div className="absolute -inset-4 border border-brand-gold/20 -z-10 translate-x-3 translate-y-4"></div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 3: Pilares de Atendimento / Especialidades */}
      <section className="py-32 md:py-48 px-6 lg:px-16 bg-brand-blue overflow-hidden">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32">
          
          <div className="w-full lg:w-5/12">
            <motion.div 
               initial={{ opacity: 0, y: 30 }} 
               whileInView={{ opacity: 1, y: 0 }} 
               viewport={{ once: true }}
               transition={{ duration: 1 }}
               className="lg:sticky top-32"
            >
               <h3 className="font-serif text-4xl md:text-5xl text-white mb-10 leading-tight">Pilares de <br/><span className="text-brand-gold italic">Atendimento</span></h3>
               <div className="aspect-[3/4] w-full max-w-md bg-[#07090c] relative group overflow-hidden">
                 <img src="https://i.imgur.com/AtR4YF4.jpeg" alt="Dr Rafael" className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-105" />
                 <div className="absolute inset-0 border border-white/10 pointer-events-none"></div>
               </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-7/12 flex flex-col justify-center">
            <div className="border-t border-white/10">
              {[
                { title: "Defesa em Processos Criminais", desc: "Atuação técnica e artesanal, desde o inquérito policial até a sentença penal, combatendo abusos do Estado." },
                { title: "Tribunais Superiores (STJ e STF)", desc: "Elaboração de recursos especiais, extraordinários e sustentação oral para reversão de decisões em última instância." },
                { title: "Habeas Corpus e Liberdade", desc: "Impugnação de prisões preventivas, temporárias e flagrantes com atendimento de extrema urgência e celeridade." },
                { title: "Acompanhamento em Delegacia", desc: "Presença física imediata em oitivas, prisões em flagrante e ações de busca e apreensão." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="py-12 border-b border-white/10 group cursor-default"
                >
                  <h4 className="font-serif text-2xl md:text-3xl lg:text-4xl text-white mb-4 group-hover:text-brand-gold transition-colors duration-500">{item.title}</h4>
                  <p className="font-sans font-light text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: Catálogo de Soluções Detalhado */}
      <section className="py-32 md:py-48 px-6 lg:px-16 bg-[#07090c] border-t border-white/5">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          <div className="w-full md:w-1/2 order-2 md:order-1">
             <div className="text-brand-gold font-sans text-[10px] uppercase tracking-[0.3em] font-semibold mb-4">Portfólio de Soluções</div>
             <h3 className="font-serif text-4xl md:text-6xl text-white mb-12 leading-tight">Escopo <br/><span className="text-brand-gold italic">Detalhado</span></h3>
             <ul className="space-y-6 lg:space-y-8">
                {[
                  "Análise Processual Estratégica",
                  "Defesa em Crimes do Colarinho Branco",
                  "Tribunal do Júri",
                  "Crimes Cibernéticos",
                  "Defesa em Lei de Drogas",
                  "Execução Penal e Progressão de Regime"
                ].map((text, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-center space-x-5 font-sans font-light text-xl text-slate-300"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-gold flex-shrink-0" />
                    <span>{text}</span>
                  </motion.li>
                ))}
             </ul>
             <div className="mt-16">
               <PillButton text="Solicitar Análise de Caso" href="https://wa.me/5575998265336" />
             </div>
          </div>
          <div className="w-full md:w-1/2 order-1 md:order-2 flex justify-center lg:justify-end">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1 }}
               className="aspect-[3/4] w-full max-w-lg overflow-hidden shrink-0 group"
            >
               <img src="https://i.imgur.com/YLXUxLO.jpeg" alt="Detalhe Jurídico" className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-105" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 5: Prova Social de Alta Autoridade (Imagens Originais) */}
      <section className="py-24 md:py-40 px-6 lg:px-16 bg-[#07090c] border-t border-white/5">
        <div className="max-w-[1600px] mx-auto text-center">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-gold font-bold mb-4 block">Endossos Reais</span>
          <h3 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white leading-tight mb-16 md:mb-24">
            A excelência evidenciada <br className="hidden md:block" /><span className="text-brand-gold italic">pelos nossos clientes.</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-24 max-w-6xl mx-auto items-start">
             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="flex justify-center w-full"
             >
               <div className="w-full max-w-full sm:max-w-lg lg:max-w-xl xl:max-w-2xl rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/10 group hover:border-brand-gold/40 hover:shadow-[0_30px_60px_rgba(205,164,111,0.15)] transition-all duration-500 bg-[#161a25]">
                 <img src="https://i.imgur.com/XryfYZf.jpeg" alt="Testemunho 1" className="w-full h-auto block transform group-hover:scale-[1.03] transition-transform duration-700" />
               </div>
             </motion.div>

             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="flex justify-center w-full md:mt-24 lg:mt-32"
             >
               <div className="w-full max-w-full sm:max-w-lg lg:max-w-xl xl:max-w-2xl rounded-3xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/10 group hover:border-brand-gold/40 hover:shadow-[0_30px_60px_rgba(205,164,111,0.15)] transition-all duration-500 bg-[#161a25]">
                 <img src="https://i.imgur.com/H2BueIf.jpeg" alt="Testemunho 2" className="w-full h-auto block transform group-hover:scale-[1.03] transition-transform duration-700" />
               </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 7: Rodapé Corporativo Elevado */}
      <footer className="bg-[#0c0e14] pt-24 pb-8 px-6 lg:px-16 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-24">
            
            <div className="lg:col-span-5 pr-8">
               <h2 className="font-serif text-3xl text-white tracking-widest mb-2">RAFAEL NUNES</h2>
               <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-8 font-semibold">Advocacia Criminal</p>
               <p className="font-sans font-light text-slate-400 text-sm leading-relaxed max-w-sm">
                 Excelência, ética e combatividade inegociável na defesa intransigente das liberdades e direitos fundamentais dos nossos constituintes.
               </p>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-white font-semibold mb-8 opacity-60">Diretório</h4>
              <ul className="space-y-4 font-sans font-light text-slate-400 text-sm">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Manifesto</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Especialidades</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Prática Nacional</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Evidências</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-white font-semibold mb-8 opacity-60">Sede Estratégica & Contato</h4>
              <ul className="space-y-3 font-sans font-light text-slate-400 text-sm mb-8 leading-relaxed">
                <li>R. Caramuru, 129 - Sala 03</li>
                <li>Brasília, Feira de Santana - BA</li>
                <li>CEP: 44088-090</li>
              </ul>
              <div className="flex flex-col space-y-6">
                <a href="https://wa.me/5575998265336" className="font-serif italic text-brand-gold text-2xl hover:text-white transition-colors">
                  (75) 99826-5336
                </a>
                <div className="flex items-center space-x-4">
                   <a href="mailto:nunes.advocacia.assessoria@gmail.com" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-brand-gold hover:border-brand-gold transition-all" aria-label="Email">
                      <Mail className="w-4 h-4" />
                   </a>
                   <a href="https://www.instagram.com/rafaelsnunes/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-brand-gold hover:border-brand-gold transition-all" aria-label="Instagram">
                      <Instagram className="w-4 h-4" />
                   </a>
                   <a href="https://www.youtube.com/@rnunesadvocacia" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-brand-gold hover:border-brand-gold transition-all" aria-label="YouTube">
                      <Youtube className="w-4 h-4" />
                   </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-white font-semibold mb-8 opacity-60">Conformidade</h4>
              <div className="p-5 border border-white/10 bg-white/[0.02]">
                <p className="font-serif text-xl text-white mb-3">OAB/BA 65.218</p>
                <div className="h-px w-full bg-white/10 mb-3"></div>
                <p className="font-sans font-light text-slate-500 text-[10px] uppercase tracking-wider mb-2">Escritório de Exercício Único</p>
                <p className="font-sans font-light text-slate-500 text-[10px] uppercase tracking-wider">CNPJ 53.175.347/0001-31</p>
              </div>
            </div>

          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-[10px] uppercase tracking-[0.15em] font-sans font-light text-slate-600 gap-6">
            <p>© {new Date().getFullYear()} Rafael Nunes Advocacia Criminal.</p>
            <div className="flex space-x-8">
               <a href="#" className="hover:text-slate-300 transition-colors">Privacidade</a>
               <a href="#" className="hover:text-slate-300 transition-colors">Governança</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action WhatsApp - Pill/Minimalist Design */}
      <a 
        href="https://wa.me/5575998265336" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-brand-green text-white p-4 lg:px-6 lg:py-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.3)] hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 group"
        aria-label="Atendimento Urgente WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 flex-shrink-0">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
        <span className="hidden lg:block font-sans font-semibold text-xs tracking-widest uppercase truncate max-w-0 group-hover:max-w-[200px] transition-all duration-500">
          Plantão Urgente
        </span>
      </a>

    </div>
  );
}


