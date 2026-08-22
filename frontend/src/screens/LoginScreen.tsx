import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

interface LoginScreenProps {
  onNavigate: (screen: 'landing' | 'register') => void;
  onLoginSuccess?: (userEmail: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigate, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Veuillez renseigner votre email et mot de passe.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess(email);
      } else {
        alert('Connexion réussie !');
      }
    }, 1200);
  };

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 w-full max-w-md mx-auto px-6 py-6 justify-between">
          <View>
            {/* Header Retour */}
            <TouchableOpacity
              onPress={() => onNavigate('landing')}
              className="py-2 mb-6 self-start"
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text className="text-zinc-400 text-[14px] font-medium">← Retour</Text>
            </TouchableOpacity>

            <Text className="text-2xl font-bold text-white mb-2 tracking-tight">Connexion</Text>
            <Text className="text-zinc-400 text-[14px] mb-8 font-normal leading-5">
              Accède à tes collaborations et ton réseau créatif.
            </Text>

            {/* Formulaire */}
            <Input
              placeholder="Numéro de mobile, nom d'utilisateur ou e-mail"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (error) setError('');
              }}
            />

            <Input
              placeholder="Mot de passe"
              isPassword
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (error) setError('');
              }}
            />

            {error ? (
              <Text className="text-rose-500 text-[12px] mb-3 font-normal">{error}</Text>
            ) : null}

            <TouchableOpacity className="items-end mb-6 py-1">
              <Text className="text-zinc-400 text-[12px] font-medium">
                Mot de passe oublié ?
              </Text>
            </TouchableOpacity>

            <Button
              title="Se connecter"
              onPress={handleLogin}
              isLoading={loading}
              variant="primary"
            />
          </View>

          {/* Pied de page */}
          <View className="border-t border-[#262626] pt-4 pb-2 flex-row justify-center items-center">
            <Text className="text-zinc-400 text-[13px]">Vous n'avez pas de compte ? </Text>
            <TouchableOpacity onPress={() => onNavigate('register')}>
              <Text className="text-neon-fuchsia font-semibold text-[13px]">Inscrivez-vous</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
