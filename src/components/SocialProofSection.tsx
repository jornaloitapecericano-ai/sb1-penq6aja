import { Users, Globe, Award, TrendingUp } from 'lucide-react';

export default function SocialProofSection() {
  const stats = [
    {
      icon: Users,
      number: '50mil+',
      label: 'Leitores Mensais',
    },
    {
      icon: Globe,
      number: '10+',
      label: 'Anos de Atuação',
    },
    {
      icon: Award,
      number: '100%',
      label: 'Comprometimento',
    },
    {
      icon: TrendingUp,
      number: 'Regional',
      label: 'Alcance Estratégico',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-700 text-white rounded-full mb-6">
            <Award className="w-4 h-4" />
            <span className="text-sm font-semibold">Credibilidade</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Números que Refletem Nossa Relevância
          </h2>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Anos de jornalismo profissional construindo credibilidade, alcance e resultados para marcas e comunidade.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl text-center shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6" />
              </div>

              <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {stat.number}
              </div>

              <div className="text-slate-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Marcas que Confiam em Nossa Credibilidade
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
            <div className="text-slate-400 font-semibold text-lg">Empresas Locais</div>
            <div className="text-slate-400 font-semibold text-lg">Instituições</div>
            <div className="text-slate-400 font-semibold text-lg">Comércio</div>
            <div className="text-slate-400 font-semibold text-lg">Serviços</div>
          </div>

          <p className="text-center text-slate-600 mt-8">
            Parceiros e anunciantes que confiam no alcance e credibilidade do Jornal O Itapecericano
          </p>
        </div>
      </div>
    </section>
  );
}
