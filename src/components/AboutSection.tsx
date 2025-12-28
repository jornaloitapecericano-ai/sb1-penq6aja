import { Newspaper, Users, MapPin, Award } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="sobre" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full mb-6">
              <Newspaper className="w-4 h-4" />
              <span className="text-sm font-semibold">Sobre o Jornal</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              O Itapecericano: Voz da Comunidade Regional
            </h2>

            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              O Jornal O Itapecericano é referência em jornalismo regional, construído sobre pilares de credibilidade, compromisso com a verdade e conexão genuína com a comunidade.
            </p>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Nossa missão é informar com qualidade e conectar marcas ao público certo, através de conteúdo profissional e canais de comunicação estratégicos.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <MapPin className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Atuação Regional</h3>
                  <p className="text-sm text-slate-600">Cobertura estratégica na região</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Award className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Credibilidade</h3>
                  <p className="text-sm text-slate-600">Jornalismo profissional e ético</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Comunidade</h3>
                  <p className="text-sm text-slate-600">Conexão com o público local</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Newspaper className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Multiplataforma</h3>
                  <p className="text-sm text-slate-600">Presença digital e tradicional</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1111368/pexels-photo-1111368.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Jornalismo profissional"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-xl shadow-xl">
              <p className="text-4xl font-bold mb-1">+10</p>
              <p className="text-sm">Anos de Credibilidade</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
