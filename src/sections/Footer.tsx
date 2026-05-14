import { Instagram, Facebook, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = '5519999824227';

  return (
    <footer className="bg-primary text-cream py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Botoquinho Club</h3>
            <p className="font-light text-sm leading-relaxed">
              Sua assinatura exclusiva de procedimentos estéticos naturais com acompanhamento profissional e preço fixo mensal.
            </p>
            <p className="font-light text-sm leading-relaxed mt-4">
              <strong className="font-medium">Dra. Giovanna Rasera</strong><br />
              Biomédica Esteta
            </p>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4">Contato</h4>
            <div className="space-y-3 font-light text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                <span>Av. Marechal Rondon, 700 - Sala 207<br />Jd. Chapadão<br />Campinas - SP<br />13.070-173</span>
              </div>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-highlight transition-colors"
              >
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                <span>(19) 99982-4227</span>
              </a>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>contato@grclinica.com.br</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/dra.girasera"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-cream/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/dra.girasera"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center hover:bg-cream/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/20 pt-8 space-y-4">
          <div className="text-sm font-light text-center md:text-left space-y-2">
            <p>
              <strong className="font-medium">CNPJ:</strong> 43.715.115/0001-75
            </p>
            <p className="text-xs leading-relaxed max-w-3xl">
              <strong className="font-medium">Conformidade LGPD:</strong> Seus dados estão protegidos conforme a Lei Geral de Proteção de Dados. Para exercer seus direitos ou obter mais informações sobre o tratamento de dados pessoais, entre em contato através dos canais acima.
            </p>
          </div>

          <div className="text-center text-sm font-light pt-4 space-y-2">
            <p>© {currentYear} Botoquinho Club. Todos os direitos reservados.</p>
            <p className="text-xs">
              Desenvolvido por{' '}
              <a
                href="https://ovoscomweb.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-highlight hover:text-cream transition-colors underline"
              >
                OvosComWeb
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
