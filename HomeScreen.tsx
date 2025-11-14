import React, { useRef, useState, useCallback } from 'react';
import Button from './Button';
import Card from './Card';
import { SparklesIcon, WandIcon, HistoryIcon, UploadIcon, LayersIcon } from './icons';
import { EditMode } from '../types';

interface HomeScreenProps {
  onEditRequest: (mode: EditMode, image: string) => void;
}

const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}> = ({ icon, title, description, onClick }) => (
  <Card className="text-center flex flex-col items-center p-8 h-full">
    <div className="mb-4 text-[#0A74FF] shadow-[0_0_20px_rgba(10,116,255,0.7)] bg-black rounded-full p-3 border-2 border-[#0A74FF]/50">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
    <p className="text-gray-400 mb-6 flex-grow">{description}</p>
    <Button onClick={onClick} variant="primary" glow>
      Iniciar
    </Button>
  </Card>
);

const HomeScreen: React.FC<HomeScreenProps> = ({ onEditRequest }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedMode, setSelectedMode] = useState<EditMode | null>(null);

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && selectedMode) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (typeof e.target?.result === 'string') {
          onEditRequest(selectedMode, e.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
    // Reset file input value to allow selecting the same file again
    event.target.value = '';
  }, [selectedMode, onEditRequest]);

  const triggerFileUpload = useCallback((mode: EditMode) => {
    setSelectedMode(mode);
    fileInputRef.current?.click();
  }, []);

  return (
    <div className="container mx-auto text-center animate-fadeIn">
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileSelect}
      />
      <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
        Edição de Fotos com <span className="text-[#0A74FF] text-shadow-[0_0_10px_#0A74FF]">IA Futurista</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12">
        Remova fundos, melhore a qualidade e restaure fotos antigas com um único clique. A precisão do futuro, hoje.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <FeatureCard
          icon={<WandIcon className="w-8 h-8" />}
          title="Remover Fundo"
          description="Isole o objeto principal da sua foto com precisão cirúrgica e fundo transparente."
          onClick={() => triggerFileUpload('remove-bg')}
        />
        <FeatureCard
          icon={<SparklesIcon className="w-8 h-8" />}
          title="Melhorar Qualidade"
          description="Aumente a resolução e a nitidez. Transforme fotos de baixa qualidade em obras de arte."
          onClick={() => triggerFileUpload('enhance')}
        />
         <FeatureCard
          icon={<HistoryIcon className="w-8 h-8" />}
          title="Restaurar Foto"
          description="Recupere memórias. Corrija arranhões, rasgos e cores desbotadas em fotos antigas."
          onClick={() => triggerFileUpload('restore')}
        />
      </div>
       <div className="mt-8">
        <Card className="!p-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="text-[#0A74FF] shadow-[0_0_20px_rgba(10,116,255,0.7)] bg-black rounded-full p-4 border-2 border-[#0A74FF]/50">
                    <LayersIcon className="w-10 h-10" />
                </div>
                <div className="text-center md:text-left">
                     <h3 className="text-xl font-bold mb-1 text-white">Troca de Fundo (PRO)</h3>
                     <p className="text-gray-400 mb-4 md:mb-0">Teletransporte-se para qualquer lugar com nossa biblioteca de fundos.</p>
                </div>
                <Button onClick={() => triggerFileUpload('swap-bg')} variant="pro" className="md:ml-auto w-full md:w-auto">
                    Testar agora
                </Button>
            </div>
        </Card>
      </div>
    </div>
  );
};

export default HomeScreen;