import React from 'react';
import Card from './Card';
import Button from './Button';
import { CrownIcon, SparklesIcon } from './icons';

interface ProModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProModal: React.FC<ProModalProps> = ({ isOpen, onClose }) => {

  if (!isOpen) return null;

  const handleSubscription = () => {
    // **IMPORTANTE**: Substitua este link pelo seu link de checkout real.
    // Por exemplo: 'https://seu-site.com/assinar'
    const subscriptionUrl = 'https://pay.cakto.com.br/4wdiuv9_549175'; // << COLOQUE SEU LINK AQUI
    window.open(subscriptionUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const features = [
    'Processamento ilimitado',
    'Acesso a todas as ferramentas IA',
    'Exportação em alta resolução (4K)',
    'Fundos premium para troca',
    'Sem filas de processamento',
  ];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <Card className="border-2 border-[#0A74FF] shadow-2xl shadow-[#0A74FF]/40">
          <div className="text-center">
            <div className="mx-auto bg-gradient-to-br from-[#0A74FF] to-black h-16 w-16 rounded-full flex items-center justify-center border-2 border-[#1E90FF] shadow-[0_0_20px_rgba(30,144,255,0.7)]">
                <CrownIcon className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold mt-4 text-white">
                Torne-se <span className="text-[#0A74FF]">PRO</span>
            </h2>
            <p className="text-gray-400 mt-2">Desbloqueie todo o potencial da IA.</p>
          </div>

          <ul className="mt-8 space-y-3 text-left">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center">
                <div className="w-5 h-5 mr-3 bg-[#0A74FF]/20 rounded-full flex items-center justify-center">
                  <SparklesIcon className="w-3 h-3 text-[#1E90FF]"/>
                </div>
                <span className="text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button variant="pro" className="w-full text-lg" glow onClick={handleSubscription}>
              Assinar PRO - R$19,90
            </Button>
            <button onClick={onClose} className="w-full mt-4 text-gray-500 hover:text-white transition-colors duration-200">
              Talvez mais tarde
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProModal;