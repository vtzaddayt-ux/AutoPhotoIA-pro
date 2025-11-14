export type Plan = 'free' | 'pro';

export interface User {
  isLoggedIn: boolean;
  plan: Plan;
  credits: number;
}

export type Screen = 'home' | 'editor' | 'settings' | 'pro';

export type EditMode = 'remove-bg' | 'enhance' | 'restore' | 'swap-bg';

export interface AdvancedOption {
  id: string;
  label: string;
  type: 'slider';
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit?: string;
  promptTemplate: (value: number) => string;
}

export interface EditModeDetails {
  title: string;
  description: string;
  prompt: string;
  proOnly: boolean;
  advancedOptions?: AdvancedOption[];
}