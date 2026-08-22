import "./global.css";
import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LandingScreen } from './src/screens/LandingScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { InscriptionFlow, InscriptionData } from './src/screens/inscription';

export type ScreenType = 'landing' | 'login' | 'register';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');

  return (
    <SafeAreaProvider>
      <View className="flex-1 bg-black">
        {currentScreen === 'landing' && (
          <LandingScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === 'login' && (
          <LoginScreen
            onNavigate={setCurrentScreen}
            onLoginSuccess={(email) => {
              alert(`Connecté en tant que ${email}`);
            }}
          />
        )}
        {currentScreen === 'register' && (
          <InscriptionFlow
            onCancel={() => setCurrentScreen('landing')}
            onSuccess={(data: InscriptionData) => {
              alert(`Bienvenue ${data.username} ! Inscription réussie avec ${data.email || 'Google'}.`);
              setCurrentScreen('landing');
            }}
          />
        )}
      </View>
    </SafeAreaProvider>
  );
}
