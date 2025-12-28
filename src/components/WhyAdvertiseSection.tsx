import { Target, TrendingUp, Shield, Network } from 'lucide-react';

export default function WhyAdvertiseSection() {
  const benefits = [
    {
      icon: Target,
      title: 'Audiência Regional Qualificada',
      description: 'Alcance o público certo: pessoas e empresas da região que consomem conteúdo local de qualidade.',
    },
    {
      icon: Shield,
      title: 'Confiança do Público',
      description: 'Sua marca associada à credibilidade construída por anos de jornalismo responsável e ético.',
    },
    {
      icon: Network,
      title: 'Presença Multicanal',
      description: 'Divulgação integrada em site, redes sociais, biolink e canais digitais estratégicos.',
    },
    {
      icon: TrendingUp,
      title: 'Resultados Comprovados',
      description: 'Cases de sucesso com marcas regionais que ampliaram visibilidade e alcançaram novos clientes.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-green-900 to-green-800 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full mb-6">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-semibold">Diferenciais</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Por Que Anunciar com O Itapecericano
          </h2>

          <p className="text-lg text-green-100 max-w-3xl mx-auto">
            Conecte sua marca ao público regional através de um veículo de comunicação confiável, estratégico e com resultados comprovados.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">
                    {benefit.title}
                  </h3>

                  <p className="text-green-100 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-green-600 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Pronto para Ampliar sua Visibilidade Regional?
          </h3>
          <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
            Fale com nossa equipe e descubra as melhores soluções de publicidade e jornalismo para sua marca.
          </p>
          <a
            href="#contato"
            className="inline-flex items-center px-8 py-4 bg-white text-green-600 font-semibold rounded-lg hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Falar com a Equipe
          </a>
        </div>
      </div>
    </section>
  );
}
