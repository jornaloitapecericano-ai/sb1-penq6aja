import { Megaphone, Globe, Share2, BarChart3 } from 'lucide-react';

export default function AdvertisingSection() {
  const services = [
    {
      icon: Megaphone,
      title: 'Anúncios Estratégicos',
      description: 'Divulgação da sua marca nos canais do jornal e plataformas digitais com alcance regional qualificado.',
    },
    {
      icon: Globe,
      title: 'Publieditoriais',
      description: 'Conteúdo patrocinado que une jornalismo e publicidade, transmitindo credibilidade e valor.',
    },
    {
      icon: Share2,
      title: 'Divulgação Multicanal',
      description: 'Campanhas integradas em site, redes sociais e canais digitais para máximo impacto.',
    },
    {
      icon: BarChart3,
      title: 'Resultados Mensuráveis',
      description: 'Acompanhamento de alcance, engajamento e posicionamento da sua marca na região.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full mb-6">
              <Megaphone className="w-4 h-4" />
              <span className="text-sm font-semibold">Soluções em Publicidade</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Publicidade que Gera Resultados
            </h2>

            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Conecte sua marca ao público regional através de soluções publicitárias profissionais, estratégicas e eficientes.
            </p>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Do lançamento de produtos à divulgação de eventos, nossos serviços publicitários combinam alcance, credibilidade e retorno sobre investimento.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm font-medium text-slate-700">Alcance Regional</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm font-medium text-slate-700">Público Qualificado</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm font-medium text-slate-700">Resultados Reais</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Publicidade profissional"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-green-50 p-8 rounded-xl hover:bg-green-100 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center mb-6">
                <service.icon className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {service.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contato"
            className="inline-flex items-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Divulgar Minha Marca
          </a>
        </div>
      </div>
    </section>
  );
}
