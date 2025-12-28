import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-900 text-white">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Jornalismo e Publicidade com Credibilidade Regional
          </h1>

          <p className="text-xl md:text-2xl text-green-100 mb-8 leading-relaxed">
            Conectando marcas e informações relevantes com a comunidade através de conteúdo profissional e alcance estratégico na região.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Anunciar com O Itapecericano
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>

            <a
              href="#sobre"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg transition-all duration-300 border border-white/20"
            >
              Conheça Nosso Trabalho
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
