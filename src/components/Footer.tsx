import { Newspaper } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <Newspaper className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold text-lg">O Itapecericano</div>
              <div className="text-sm text-slate-400">Jornalismo com Credibilidade</div>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Jornal O Itapecericano. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
