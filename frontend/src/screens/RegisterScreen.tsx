import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

interface RegisterScreenProps {
  onNavigate: (screen: 'landing' | 'login') => void;
  onRegisterSuccess?: (userData: { name: string; role: string }) => void;
}

export type UserRole = 'rookie' | 'linker' | 'visionnaire';

interface RoleOption {
  id: UserRole;
  title: string;
  subtitle: string;
  badge: string;
  icon: string;
}

const ROLES: RoleOption[] = [
  {
    id: 'rookie',
    title: 'Le Rookie',
    subtitle: 'Jeune freelance, beatmaker ou artiste en plein essor',
    badge: 'FREELANCE',
    icon: '⚡',
  },
  {
    id: 'linker',
    title: 'Le Linker',
    subtitle: 'Connecteur réseau, booker & dénicheur de talents',
    badge: 'CONNECTOR',
    icon: '🔗',
  },
  {
    id: 'visionnaire',
    title: 'Le Visionnaire',
    subtitle: 'Directeur artistique & porteur de projets ambitieux',
    badge: 'LEADER',
    icon: '🔮',
  },
];

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ onNavigate, onRegisterSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('rookie');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setError('');
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onRegisterSuccess) {
        onRegisterSuccess({ name, role: selectedRole });
      } else {
        alert(`Bienvenue ${name} ! Profil ${selectedRole.toUpperCase()} créé.`);
      }
    }, 1300);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Navigation retour */}
        <TouchableOpacity
          onPress={() => onNavigate('landing')}
          className="py-2 mb-4 self-start"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text className="text-zinc-400 font-semibold">← Retour</Text>
        </TouchableOpacity>

        <Text className="text-3xl font-extrabold text-white">Rejoins le réseau</Text>
        <Text className="text-zinc-400 text-sm mt-1 mb-6">
          Définis ton statut pour être immédiatement connecté aux bons collaborateurs.
        </Text>

        {/* Sélecteur de Persona */}
        <Text className="text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2.5">
          1. Choisis ton profil créatif
        </Text>

        <View className="gap-3 mb-6">
          {ROLES.map((role) => {
            const isSelected = selectedRole === role.id;
            return (
              <TouchableOpacity
                key={role.id}
                onPress={() => setSelectedRole(role.id)}
                activeOpacity={0.8}
                className={`p-4 rounded-sm border transition-all ${
                  isSelected
                    ? 'bg-zinc-900 border-neon-fuchsia'
                    : 'bg-zinc-950/80 border-zinc-800'
                }`}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center flex-1 mr-2">
                    <Text className="text-2xl mr-3">{role.icon}</Text>
                    <View className="flex-1">
                      <View className="flex-row items-center gap-2">
                        <Text className={`font-bold text-base ${isSelected ? 'text-white' : 'text-zinc-300'}`}>
                          {role.title}
                        </Text>
                        <View className={`px-2 py-0.5 rounded-sm ${isSelected ? 'bg-neon-fuchsia/20' : 'bg-zinc-800'}`}>
                          <Text className={`text-[10px] font-bold ${isSelected ? 'text-neon-fuchsia' : 'text-zinc-400'}`}>
                            {role.badge}
                          </Text>
                        </View>
                      </View>
                      <Text className="text-zinc-400 text-xs mt-1 leading-4">
                        {role.subtitle}
                      </Text>
                    </View>
                  </View>

                  {/* Radio Indicator */}
                  <View
                    className={`w-6 h-6 rounded-full border items-center justify-center ${
                      isSelected ? 'border-neon-fuchsia bg-neon-fuchsia' : 'border-zinc-700'
                    }`}
                  >
                    {isSelected && <View className="w-2.5 h-2.5 rounded-full bg-white" />}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Inputs de profil */}
        <Text className="text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2.5">
          2. Tes informations
        </Text>

        <Input
          label="Pseudo / Nom d'artiste"
          placeholder="ex: Kyo Beatmaker"
          value={name}
          onChangeText={(t) => {
            setName(t);
            if (error) setError('');
          }}
        />

        <Input
          label="Email professionnel"
          placeholder="ex: contact@kyoprod.fr"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={(t) => {
            setEmail(t);
            if (error) setError('');
          }}
        />

        <Input
          label="Mot de passe"
          placeholder="••••••••"
          isPassword
          value={password}
          onChangeText={(t) => {
            setPassword(t);
            if (error) setError('');
          }}
        />

        {error ? (
          <Text className="text-rose-500 text-xs mb-3 font-medium">{error}</Text>
        ) : null}

        <Button
          title="Créer mon profil & Rejoindre"
          onPress={handleRegister}
          isLoading={loading}
          variant="primary"
          className="mt-2"
        />

        {/* Déjà inscrit */}
        <View className="flex-row justify-center items-center py-6">
          <Text className="text-zinc-400 text-sm">Déjà membre de LinkUp! ? </Text>
          <TouchableOpacity onPress={() => onNavigate('login')}>
            <Text className="text-neon-fuchsia font-bold text-sm">Se connecter</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
