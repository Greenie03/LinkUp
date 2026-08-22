import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/Button';
import { GoogleButton } from '../../components/GoogleButton';

interface StepMethodProps {
  onGoogle: () => void;
  onEmail: () => void;
  onBack: () => void;
}

export const StepMethod: React.FC<StepMethodProps> = ({ onGoogle, onEmail, onBack }) => {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1 w-full max-w-md mx-auto px-6 py-6 justify-between">
        <View>
          {/* Header */}
          <TouchableOpacity
            onPress={onBack}
            className="py-2 mb-8 self-start"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text className="text-zinc-400 text-sm font-semibold">← Retour</Text>
          </TouchableOpacity>

          {/* Titre & Description */}
          <View className="mb-8">
            <Text className="text-2xl font-bold text-white mb-2 tracking-tight">
              Créer un compte
            </Text>
            <Text className="text-zinc-400 text-sm leading-5 font-normal">
              Inscris-toi pour collaborer avec d'autres artistes et partager tes projets.
            </Text>
          </View>

          {/* Bouton Google */}
          <GoogleButton
            onPress={() => {
              alert('Connexion Google en cours de développement.');
            }}
            title="Continuer avec Google"
          />

          {/* Séparateur */}
          <View className="flex-row items-center my-6">
            <View className="flex-1 h-[1px] bg-zinc-800" />
            <Text className="mx-4 text-zinc-500 text-xs font-bold uppercase tracking-wider">
              OU
            </Text>
            <View className="flex-1 h-[1px] bg-zinc-800" />
          </View>

          {/* Bouton Email */}
          <Button
            title="S'inscrire avec un email"
            onPress={onEmail}
            variant="primary"
          />
        </View>

        {/* Conditions */}
        <View className="items-center py-4 px-2">
          <Text className="text-zinc-500 text-xs text-center leading-4">
            En vous inscrivant, vous acceptez nos{' '}
            <Text className="text-zinc-400 font-medium">Conditions générales</Text> et notre{' '}
            <Text className="text-zinc-400 font-medium">Politique de confidentialité</Text>.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};
