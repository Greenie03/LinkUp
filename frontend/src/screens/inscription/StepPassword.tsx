import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { StepLayout } from './StepLayout';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

interface StepPasswordProps {
  initialValue: string;
  onNext: (password: string) => void;
  onBack: () => void;
}

export const StepPassword: React.FC<StepPasswordProps> = ({ initialValue, onNext, onBack }) => {
  const [password, setPassword] = useState(initialValue);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!password || password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 lettres ou chiffres.');
      return;
    }
    if (confirmPassword && password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    setError('');
    onNext(password);
  };

  return (
    <StepLayout
      title="Créer un mot de passe"
      step={3}
      totalSteps={4}
      onBack={onBack}
    >
      <View className="flex-1 justify-between">
        <View>
          <Text className="text-zinc-400 text-[14px] leading-5 mb-6 font-normal">
            Créez un mot de passe d’au moins 6 caractères pour sécuriser votre compte.
          </Text>

          <Input
            placeholder="Mot de passe"
            isPassword
            value={password}
            onChangeText={(t) => {
              setPassword(t);
              if (error) setError('');
            }}
          />

          <Input
            placeholder="Confirmer le mot de passe"
            isPassword
            value={confirmPassword}
            onChangeText={(t) => {
              setConfirmPassword(t);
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
