import { useState } from 'react';
import { X, User, Phone, Mail } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  contexto?: string;
  planoNome?: string;
  valorPix?: string;
  valorParcelado?: string;
}

export default function WhatsAppModal({
  isOpen,
  onClose,
  contexto = '',
  planoNome = '',
  valorPix = '',
  valorParcelado = ''
}: WhatsAppModalProps) {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    email: ''
  });

  const formatWhatsApp = (value: string) => {
    const cleaned = value.replace(/\D/g, '');

    if (cleaned.length <= 2) {
      return cleaned;
    } else if (cleaned.length <= 7) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`;
    } else if (cleaned.length <= 11) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
    } else {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7, 11)}`;
    }
  };

  const handleWhatsAppChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatWhatsApp(e.target.value);
    setFormData({ ...formData, whatsapp: formatted });
  };

  const getFormSubject = () => {
    if (planoNome) {
      return `Novo Lead: ${planoNome}`;
    }
    return 'Novo Contato - Botoquinho Club';
  };

  if (!isOpen) return null;

  const currentUrl = window.location.origin;
  const successUrl = `${currentUrl}/success.html`;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-8 relative shadow-2xl transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-accent hover:text-primary transition-colors"
          aria-label="Fechar"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <Phone className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-2xl font-semibold text-primary mb-2">
            Fale Conosco no WhatsApp
          </h3>
          <p className="text-accent font-light">
            Preencha seus dados para iniciar a conversa
          </p>
        </div>

        <form
          action="https://formsubmit.co/contato@grclinica.com.br"
          method="POST"
          className="space-y-4"
        >
          <input type="hidden" name="_next" value={successUrl} />
          <input type="hidden" name="_subject" value={getFormSubject()} />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_autoresponse" value="false" />
          <input type="hidden" name="_template" value="table" />

          <input type="hidden" name="Plano_Escolhido" value={planoNome} />
          <input type="hidden" name="Valor_PIX" value={valorPix} />
          <input type="hidden" name="Valor_Parcelado" value={valorParcelado} />
          <input type="hidden" name="Mensagem_Contexto" value={contexto} />

          <div className="relative">
            <label htmlFor="nome" className="block text-sm font-medium text-primary mb-2">
              Nome Completo
            </label>
            <User className="absolute left-3 top-10 w-5 h-5 text-accent pointer-events-none" />
            <input
              type="text"
              id="nome"
              name="Nome_Completo"
              placeholder="Digite seu nome"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              required
              minLength={3}
              className="w-full pl-10 pr-4 py-3 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            />
          </div>

          <div className="relative">
            <label htmlFor="whatsapp" className="block text-sm font-medium text-primary mb-2">
              WhatsApp
            </label>
            <Phone className="absolute left-3 top-10 w-5 h-5 text-accent pointer-events-none" />
            <input
              type="tel"
              id="whatsapp"
              name="Telefone_WhatsApp"
              placeholder="(00) 00000-0000"
              value={formData.whatsapp}
              onChange={handleWhatsAppChange}
              required
              pattern="^\(\d{2}\)\s\d{4,5}-\d{4}$"
              title="Digite um WhatsApp válido no formato (00) 00000-0000"
              className="w-full pl-10 pr-4 py-3 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            />
          </div>

          <div className="relative">
            <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
              E-mail
            </label>
            <Mail className="absolute left-3 top-10 w-5 h-5 text-accent pointer-events-none" />
            <input
              type="email"
              id="email"
              name="Email_Cliente"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full pl-10 pr-4 py-3 border border-cream rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Iniciar Conversa no WhatsApp
          </button>
        </form>

        <p className="text-xs text-accent font-light text-center mt-4">
          Ao continuar, você será redirecionado para o WhatsApp
        </p>
      </div>
    </div>
  );
}
