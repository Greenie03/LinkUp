import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'ghost' | 'secondary';
  isLoading?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  isLoading = false,
  className = '',
  icon,
}) => {
  const baseStyle = 'w-full h-[44px] rounded-lg items-center justify-center flex-row active:opacity-80';

  const variants = {
    primary: 'bg-neon-fuchsia',
    secondary: 'bg-[#1e1e1e] border border-[#262626]',
    outline: 'bg-transparent border border-[#262626] active:bg-[#121212]',
    ghost: 'bg-transparent',
  };

  const textVariants = {
    primary: 'text-white font-semibold text-[14px]',
    secondary: 'text-zinc-200 font-semibold text-[14px]',
    outline: 'text-zinc-200 font-semibold text-[14px]',
    ghost: 'text-zinc-400 font-semibold text-[13px]',
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isLoading}
      activeOpacity={0.8}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {isLoading ? (
        <ActivityIndicator color="#ffffff" size="small" />
      ) : (
        <View className="flex-row items-center justify-center">
          {icon && <View className="mr-2">{icon}</View>}
          <Text className={textVariants[variant]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
