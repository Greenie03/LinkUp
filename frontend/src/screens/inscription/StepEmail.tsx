import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { StepLayout } from './StepLayout';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

interface StepEmailProps {
  initialValue: string;
  onNext: (email: string) => void;
  onBack: () => void;
}

export const StepEmail: React.FC<StepEmailProps> = ({ initialValue, onNext, onBack }) => {
  const [email, setEmail] = useState(initialValue);
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!email.trim() || !email.includes('@')) {
      setError('Veuillez entrer une adresse email valide.');
      return;
    }
    setError('');
    onNext(email.trim());
  };

  return (
    <StepLayout
      title="Quel est votre e-mail ?"
      step={1}
      totalSteps={4}
      onBack={onBack}
    >
      <View className="flex-1 justify-between">
        <View>
          <Text className="text-zinc-400 text-[14px] leading-5 mb-6 font-normal">
            Saisissez l'adresse e-mail à laquelle vous pouvez être contacté. Personne ne la verra sur votre profil.
          </Text>

          <Input
            placeholder="Adresse e-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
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
