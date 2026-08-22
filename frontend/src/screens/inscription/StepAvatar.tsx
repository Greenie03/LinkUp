import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { StepLayout } from './StepLayout';
import { Button } from '../../components/Button';

interface StepAvatarProps {
  initialValue: string | null;
  onFinish: (avatarUri: string | null) => void;
  onBack: () => void;
  isLoading?: boolean;
}

export const StepAvatar: React.FC<StepAvatarProps> = ({
  initialValue,
  onFinish,
  onBack,
  isLoading = false,
}) => {
  const [hasAvatar, setHasAvatar] = useState(Boolean(initialValue));

  const handleToggleAvatar = () => {
    setHasAvatar(!hasAvatar);
  };

  const handleComplete = () => {
    onFinish(hasAvatar ? 'custom_avatar_uri' : null);
  };

  return (
    <StepLayout
      title="Ajouter une photo de profil"
      step={4}
      totalSteps={4}
      onBack={onBack}
      rightAction={{
        label: 'Ignorer',
        onPress: () => onFinish(null),
      }}
    >
      <View className="flex-1 justify-between items-center">
        <View className="items-center w-full mt-2">
          <Text className="text-zinc-400 text-[14px] text-center mb-8 font-normal leading-5">
            Ajoutez une photo pour que vos collaborateurs puissent vous reconnaître facilement.
          </Text>

          {/* Avatar circulaire */}
          <TouchableOpacity
            onPress={handleToggleAvatar}
            activeOpacity={0.85}
            className="w-32 h-32 rounded-full bg-[#121212] border-2 border-[#262626] items-center justify-center mb-4 relative"
          >
            {hasAvatar ? (
              <View className="items-center justify-center">
                <Text className="text-4xl">👤</Text>
              </View>
            ) : (
              <View className="items-center justify-center">
                <Text className="text-3xl text-zinc-500">📷</Text>
              </View>
            )}

            {/* Badge d'action */}
            <View className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-neon-fuchsia items-center justify-center border-2 border-black">
              <Text className="text-white font-bold text-base leading-4">
                {hasAvatar ? '✓' : '+'}
              </Text>
            </View>
          </TouchableOpacity>

          <Text className="text-zinc-500 text-[12px] text-center mt-2">
            {hasAvatar ? 'Appuyez pour modifier' : 'Vous pourrez toujours la modifier plus tard'}
          </Text>
        </View>

        <View className="w-full gap-2.5">
          <Button
            title={hasAvatar ? 'Terminer' : 'Ajouter une photo'}
            onPress={handleComplete}
            isLoading={isLoading}
            variant="primary"
          />
          <Button
            title="Ignorer"
            onPress={() => onFinish(null)}
            variant="ghost"
          />
        </View>
      </View>
    </StepLayout>
  );
};
