import { Phone, Mail, ExternalLink, MessageCircle } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contato" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full mb-6">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-semibold">Contato</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Fale com Nossa Equipe
            </h2>

            <p className="text-lg text-slate-600">
              Entre em contato e descubra como podemos ajudar sua marca a alcançar mais visibilidade e credibilidade na região.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <a
                href="https://wa.me/5511977420005"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/10"
              >
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-slate-300 mb-1">WhatsApp</div>
                  <div className="font-semibold">(11) 9.7742-0005</div>
                </div>
              </a>

              <a
                href="mailto:jornaloitapecericano@gmail.com"
                className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/10"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-slate-300 mb-1">E-mail</div>
                  <div className="font-semibold">jornaloitapecericano@gmail.com</div>
                </div>
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <a
                href="https://www.oitapecericano.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/10"
              >
                <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-slate-300 mb-1">Site Oficial</div>
                  <div className="font-semibold">www.oitapecericano.com.br</div>
                </div>
              </a>

              <a
                href="https://biolink.website/jornaloitapecericano"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/10"
              >
                <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-slate-300 mb-1">Redes Sociais</div>
                  <div className="font-semibold">Todos os Canais</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
