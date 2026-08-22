import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface StepLayoutProps {
  title: string;
  step: number;
  totalSteps: number;
  onBack: () => void;
  rightAction?: {
    label: string;
    onPress: () => void;
  };
  children: React.ReactNode;
}

export const StepLayout: React.FC<StepLayoutProps> = ({
  title,
  step,
  totalSteps,
  onBack,
  rightAction,
  children,
}) => {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1 w-full max-w-md mx-auto px-6 py-6">
        {/* Header avec Retour et Skip */}
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity
            onPress={onBack}
            className="py-1.5"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text className="text-zinc-400 text-[14px] font-medium">← Retour</Text>
          </TouchableOpacity>

          {rightAction && (
            <TouchableOpacity
              onPress={rightAction.onPress}
              className="py-1 px-3 bg-[#121212] border border-[#262626] rounded-full"
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text className="text-zinc-400 text-[12px] font-medium">
                {rightAction.label}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Barre de progression */}
        <View className="flex-row gap-1.5 mb-6">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <View
              key={i}
              className={`flex-1 h-[2.5px] rounded-full ${i < step ? 'bg-neon-fuchsia' : 'bg-[#262626]'}`}
            />
          ))}
        </View>

        {/* Titre */}
        <Text className="text-2xl font-bold text-white mb-6 tracking-tight">{title}</Text>

        {/* Contenu */}
        <View className="flex-1">{children}</View>
      </View>
    </SafeAreaView>
  );
};
