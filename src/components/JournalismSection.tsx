import { FileText, Camera, PenTool, TrendingUp } from 'lucide-react';

export default function JournalismSection() {
  const services = [
    {
      icon: FileText,
      title: 'Reportagens Institucionais',
      description: 'Conteúdo jornalístico profissional que destaca sua empresa, projeto ou iniciativa com credibilidade e alcance.',
    },
    {
      icon: Camera,
      title: 'Cobertura de Eventos',
      description: 'Registro completo de eventos corporativos, culturais e comunitários com equipe especializada.',
    },
    {
      icon: PenTool,
      title: 'Conteúdo Editorial Profissional',
      description: 'Produção de matérias, entrevistas e artigos que transmitem autoridade e informação qualificada.',
    },
    {
      icon: TrendingUp,
      title: 'Visibilidade e Autoridade',
      description: 'Posicionamento estratégico da sua marca através de conteúdo jornalístico de qualidade.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-700 text-white rounded-full mb-6">
            <FileText className="w-4 h-4" />
            <span className="text-sm font-semibold">Soluções em Jornalismo</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Conteúdo Jornalístico com Credibilidade
          </h2>

          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Serviços editoriais profissionais que elevam sua marca através de informação qualificada e alcance estratégico.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-green-100"
            >
              <div className="w-12 h-12 bg-green-700 text-white rounded-lg flex items-center justify-center mb-6">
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
            className="inline-flex items-center px-8 py-4 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Solicitar Cobertura Jornalística
          </a>
        </div>
      </div>
    </section>
  );
}
