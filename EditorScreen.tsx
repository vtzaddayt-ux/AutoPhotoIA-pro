import React, { useState, useEffect, useRef } from 'react';
import { EditMode } from '../types';
import Button from './Button';
import Card from './Card';
import { LoaderIcon, SparklesIcon, WandIcon } from './icons';
import { EDIT_MODES, BACKGROUND_IMAGES } from '../constants';
import { processImageWithAI } from '../services/geminiService.ts';
import { useUser } from '../hooks/useUser';
import ProModal from './ProModal';
import Slider from './Slider';

interface EditorScreenProps {
  editMode: EditMode;
  initialImage: string | null;
  onExit: () => void;
}

const EditorScreen: React.FC<EditorScreenProps> = ({ editMode, initialImage, onExit }) => {
  const [originalImage, setOriginalImage] = useState<string | null>(initialImage);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProModalOpen, setIsProModalOpen] = useState(false);
  const [selectedBg, setSelectedBg] = useState<string | null>(null);
  const [advancedOptionsValues, setAdvancedOptionsValues] = useState<{ [key: string]: number }>({});

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user, useCredit } = useUser();
  const modeDetails = EDIT_MODES[editMode];

  useEffect(() => {
    // Reset state when mode or initial image changes
    setOriginalImage(initialImage);
    setProcessedImage(null);
    setIsLoading(false);
    setError(null);
    setSelectedBg(null);

    // Initialize advanced options state
    const initialValues: { [key: string]: number } = {};
    modeDetails.advancedOptions?.forEach(opt => {
      initialValues[opt.id] = opt.defaultValue;
    });
    setAdvancedOptionsValues(initialValues);

  }, [editMode, initialImage, modeDetails.advancedOptions]);

  const handleOptionChange = (id: string, value: number) => {
    setAdvancedOptionsValues(prev => ({ ...prev, [id]: value }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setOriginalImage(e.target?.result as string);
        setProcessedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const dataURLtoFile = (dataurl: string, filename: string): File | null => {
    const arr = dataurl.split(',');
    if (arr.length < 2) return null;
    const mimeMatch = arr[0].match(/:(.*?);/);
    if (!mimeMatch) return null;
    const mime = mimeMatch[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while(n--){
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, {type:mime});
  }
  
  const buildPrompt = (): string => {
    let finalPrompt = modeDetails.prompt;
    const advancedPrompts: string[] = [];

    modeDetails.advancedOptions?.forEach(option => {
        const value = advancedOptionsValues[option.id];
        if (value !== undefined) {
            advancedPrompts.push(option.promptTemplate(value));
        }
    });

    if (advancedPrompts.length > 0) {
        finalPrompt += ` Specific instructions: ${advancedPrompts.join(' ')}`;
    }
    
    if (editMode === 'swap-bg' && selectedBg) {
        finalPrompt += ` The new background should be the one I provided.`;
    } else if (editMode === 'swap-bg' && !selectedBg) {
        finalPrompt += ` The new background should be a professional, slightly blurred studio background.`
    }

    return finalPrompt;
  };


  const handleApplyAI = async () => {
    if (!originalImage) {
      setError('Por favor, carregue uma imagem primeiro.');
      return;
    }

    if (modeDetails.proOnly && user.plan === 'free') {
      setIsProModalOpen(true);
      return;
    }
    
    if (!useCredit()) {
        setError('Você não tem créditos suficientes. Assine o PRO para ter acesso ilimitado.');
        return;
    }

    setIsLoading(true);
    setError(null);
    setProcessedImage(null);

    const imageFile = dataURLtoFile(originalImage, 'source_image');
    if(!imageFile) {
        setError("Imagem original inválida.");
        setIsLoading(false);
        return;
    }

    try {
      const finalPrompt = buildPrompt();
      console.log("Final Prompt:", finalPrompt);
      const result = await processImageWithAI(imageFile, finalPrompt);
      setProcessedImage(result);
    } catch (e: any) {
      setError(e.message || 'Ocorreu um erro desconhecido.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const downloadImage = () => {
    if (!processedImage) return;
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = `AutoPhoto_IA_${editMode}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container mx-auto animate-fadeIn">
      <ProModal isOpen={isProModalOpen} onClose={() => setIsProModalOpen(false)} />
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-shadow-[0_0_10px_#0A74FF]">{modeDetails.title}</h1>
        <p className="text-lg text-gray-400">{modeDetails.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="flex flex-col items-center justify-center p-4 min-h-[300px] md:min-h-[500px]">
          <h2 className="text-2xl font-semibold mb-4 text-[#1E90FF]">Antes</h2>
          {originalImage ? (
            <img src={originalImage} alt="Original" className="max-w-full max-h-[400px] object-contain rounded-lg" />
          ) : (
             <div className="text-center text-gray-500">
                <WandIcon className="w-16 h-16 mx-auto mb-4"/>
                <p>Carregue uma imagem para começar</p>
            </div>
          )}
        </Card>

        <Card className="relative flex flex-col items-center justify-center p-4 min-h-[300px] md:min-h-[500px]">
          <h2 className="text-2xl font-semibold mb-4 text-[#1E90FF]">Depois</h2>
          {isLoading && (
            <div className="text-center text-[#0A74FF]">
              <LoaderIcon className="w-16 h-16 mx-auto animate-spin mb-4" />
              <p className="text-lg">Processando com IA...</p>
              <p className="text-sm text-gray-400">Isso pode levar alguns instantes.</p>
            </div>
          )}
          {error && <p className="text-red-500 text-center">{error}</p>}
          {processedImage && (
             <div className="relative w-full h-full flex items-center justify-center">
              {selectedBg && (
                <img src={selectedBg} alt="Selected Background" className="absolute inset-0 w-full h-full object-cover rounded-lg -z-10" />
              )}
              <img src={processedImage} alt="Processada" className="max-w-full max-h-[400px] object-contain rounded-lg z-0" />
            </div>
          )}
          {!isLoading && !processedImage && !error && (
            <div className="text-center text-gray-500">
                <SparklesIcon className="w-16 h-16 mx-auto mb-4"/>
                <p>O resultado da IA aparecerá aqui</p>
            </div>
          )}
        </Card>
      </div>

      {modeDetails.advancedOptions && modeDetails.advancedOptions.length > 0 && (
        <Card className="mt-8">
            <h3 className="text-xl font-bold mb-6 text-center text-white">Opções Avançadas</h3>
            <div className="space-y-6 max-w-lg mx-auto">
              {modeDetails.advancedOptions.map(option => (
                <Slider
                  key={option.id}
                  label={option.label}
                  min={option.min}
                  max={option.max}
                  step={option.step}
                  value={advancedOptionsValues[option.id] ?? option.defaultValue}
                  onChange={(e) => handleOptionChange(option.id, Number(e.target.value))}
                  unit={option.unit}
                />
              ))}
            </div>
        </Card>
      )}

      {editMode === 'swap-bg' && processedImage && (
        <Card className="mt-8">
            <h3 className="text-xl font-bold mb-4 text-center">Escolha um Fundo</h3>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
                {BACKGROUND_IMAGES.map(bg => (
                    <img 
                        key={bg}
                        src={bg}
                        alt="background option"
                        onClick={() => setSelectedBg(bg)}
                        className={`w-full h-20 object-cover rounded-md cursor-pointer border-2 transition-all duration-200 ${selectedBg === bg ? 'border-[#0A74FF] scale-110 shadow-[0_0_15px_rgba(10,116,255,0.7)]' : 'border-transparent hover:border-gray-600'}`}
                    />
                ))}
            </div>
        </Card>
      )}

      <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button onClick={() => fileInputRef.current?.click()} variant="secondary" className="w-full sm:w-auto">
          {originalImage ? 'Trocar Imagem' : 'Carregar Imagem'}
        </Button>
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />

        <Button onClick={handleApplyAI} variant="primary" glow disabled={!originalImage || isLoading} className="w-full sm:w-auto">
          {isLoading ? 'Processando...' : `Aplicar ${modeDetails.title}`}
        </Button>

        {processedImage && (
          <Button onClick={downloadImage} variant="pro" className="w-full sm:w-auto">
            Baixar Resultado
          </Button>
        )}
      </div>
      <div className="text-center mt-6">
        <button onClick={onExit} className="text-gray-500 hover:text-white transition-colors duration-200">
            &larr; Voltar para o Início
        </button>
      </div>
    </div>
  );
};

export default EditorScreen;