import React from 'react';
import Card from './Card';
import Button from './Button';
import { useUser } from '../hooks/useUser';

const ToggleSwitch: React.FC<{ label: string; enabled: boolean; onToggle: () => void }> = ({ label, enabled, onToggle }) => (
  <div className="flex items-center justify-between">
    <span className="text-gray-300">{label}</span>
    <button
      onClick={onToggle}
      className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-[#0A74FF] ${
        enabled ? 'bg-[#0A74FF]' : 'bg-gray-700'
      }`}
    >
      <span
        className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
);


const SettingsScreen: React.FC = () => {
    const { user, login, logout, upgradeToPro, downgradeToFree } = useUser();
    const [notifications, setNotifications] = React.useState(true);
    const [autoSave, setAutoSave] = React.useState(false);

    return (
        <div className="max-w-2xl mx-auto animate-fadeIn">
            <h1 className="text-4xl font-bold text-center mb-8 text-shadow-[0_0_10px_#0A74FF]">Configurações</h1>
            <Card>
                <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-[#1E90FF]">Preferências</h2>
                    <ToggleSwitch label="Receber notificações" enabled={notifications} onToggle={() => setNotifications(!notifications)} />
                    <ToggleSwitch label="Salvar automaticamente na nuvem" enabled={autoSave} onToggle={() => setAutoSave(!autoSave)} />

                    <div className="border-t border-[#0A74FF]/20 my-6"></div>

                    <h2 className="text-xl font-semibold text-[#1E90FF]">Conta</h2>
                    {user.isLoggedIn ? (
                        <div className="space-y-4">
                            <p className="text-gray-400">
                                Você está logado como um usuário <span className="font-bold text-white">{user.plan.toUpperCase()}</span>.
                            </p>
                            {user.plan === 'free' ? (
                                <Button onClick={upgradeToPro} variant="pro" className="w-full">
                                    Upgrade para PRO
                                </Button>
                            ) : (
                                <Button onClick={downgradeToFree} variant="secondary" className="w-full">
                                    Downgrade para FREE
                                </Button>
                            )}
                             <Button onClick={logout} variant="primary" glow className="w-full">
                                Sair
                            </Button>
                        </div>
                    ) : (
                        <div className="text-center space-y-4">
                            <p className="text-gray-400">Faça login para salvar suas edições.</p>
                             <Button onClick={login} variant="primary" glow className="w-full">
                                Login com Google / E-mail
                            </Button>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default SettingsScreen;