import { EditModeDetails } from './types';

export const BACKGROUND_IMAGES = [
  'https://picsum.photos/id/1015/1920/1080', // Forest
  'https://picsum.photos/id/1040/1920/1080', // Cityscape
  'https://picsum.photos/id/106/1920/1080',  // Mountains
  'https://picsum.photos/id/129/1920/1080',  // Beach
  'https://picsum.photos/id/211/1920/1080',  // Abstract
  'https://picsum.photos/id/367/1920/1080',  // Office
  'https://picsum.photos/id/431/1920/1080',  // Galaxy
  'https://picsum.photos/id/536/1920/1080',  // Minimalist
];

export const EDIT_MODES: { [key: string]: EditModeDetails } = {
  'remove-bg': {
    title: 'Remover Fundo',
    description: 'Remoção automática de fundo com IA.',
    prompt: 'Remove the background from this image, leaving only the main subject with a transparent background. Output as a PNG.',
    proOnly: false,
    advancedOptions: [
      { id: 'edgeFeathering', label: 'Suavização de Borda', type: 'slider', min: 0, max: 10, step: 1, defaultValue: 2, unit: 'px', promptTemplate: (v) => `Apply a subtle edge feathering of about ${v} pixels to make the cutout blend smoothly.` },
    ]
  },
  'enhance': {
    title: 'Melhorar Qualidade',
    description: 'Upscale 2x/4x, nitidez e anti-ruído.',
    prompt: 'Enhance this photo. Improve overall quality to look professional and high-resolution.',
    proOnly: false,
    advancedOptions: [
        { id: 'upscale', label: 'Fator de Upscale', type: 'slider', min: 1, max: 4, step: 1, defaultValue: 2, unit: 'x', promptTemplate: (v) => `Perform ${v}x upscaling.` },
        { id: 'sharpness', label: 'Nitidez', type: 'slider', min: 0, max: 100, step: 5, defaultValue: 50, unit: '%', promptTemplate: (v) => `Apply sharpness enhancement at ${v}%.` },
        { id: 'noiseReduction', label: 'Redução de Ruído', type: 'slider', min: 0, max: 100, step: 5, defaultValue: 40, unit: '%', promptTemplate: (v) => `Apply noise reduction at ${v}%.` },
    ]
  },
  'restore': {
    title: 'Restaurar Foto',
    description: 'Restauração de fotos antigas ou danificadas.',
    prompt: 'Restore this old photograph. Please fix any scratches, tears, or discoloration. Improve the clarity and restore the colors to their original state.',
    proOnly: true,
    advancedOptions: [
        { id: 'scratchRemoval', label: 'Remoção de Riscos', type: 'slider', min: 0, max: 100, step: 5, defaultValue: 75, unit: '%', promptTemplate: (v) => `Focus on scratch and tear removal with an intensity of ${v}%.` },
        { id: 'colorCorrection', label: 'Correção de Cor', type: 'slider', min: 0, max: 100, step: 5, defaultValue: 80, unit: '%', promptTemplate: (v) => `Restore faded colors with a correction intensity of ${v}%.` },
    ]
  },
  'swap-bg': {
    title: 'Trocar Fundo',
    description: 'Recorte inteligente e troca de fundo.',
    prompt: 'Isolate the main subject and place it on a new background. Make the lighting on the subject match the new background.',
    proOnly: true,
    advancedOptions: [
        { id: 'backgroundBlur', label: 'Desfoque do Fundo', type: 'slider', min: 0, max: 100, step: 5, defaultValue: 30, unit: '%', promptTemplate: (v) => `The new background should have a professional blur effect (bokeh) at an intensity of about ${v}%.` },
    ]
  },
};