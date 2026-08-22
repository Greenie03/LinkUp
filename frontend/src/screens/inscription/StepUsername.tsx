import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { StepLayout } from './StepLayout';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

interface StepUsernameProps {
  initialValue: string;
  onNext: (username: string) => void;
  onBack: () => void;
}

export const StepUsername: React.FC<StepUsernameProps> = ({ initialValue, onNext, onBack }) => {
  const [username, setUsername] = useState(initialValue);
  const [error, setError] = useState('');

  const handleNext = () => {
    const cleaned = username.trim().toLowerCase().replace(/\s+/g, '_');
    if (!cleaned || cleaned.length < 3) {
      setError('Votre nom d’utilisateur doit comporter au moins 3 caractères.');
      return;
    }
    setError('');
    onNext(cleaned);
  };

  return (
    <StepLayout
      title="Créer un nom d'utilisateur"
      step={2}
      totalSteps={4}
      onBack={onBack}
    >
      <View className="flex-1 justify-between">
        <View>
          <Text className="text-zinc-400 text-[14px] leading-5 mb-6 font-normal">
            Choisissez un nom d'utilisateur pour votre nouveau compte. Vous pourrez toujours le modifier plus tard.
          </Text>

          <Input
            placeholder="Nom d'utilisateur"
            autoCapitalize="none"
            value={username}
            onChangeText={(t) => {
              setUsername(t);
              if (error) setError('');
            }}
            error={error}
          />
        </View>

        <Button title="Suivant" onPress={handleNext} variant="primary" />
      </View>
    </StepLayout>
  );
};
