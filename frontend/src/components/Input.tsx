import React, { useState } from 'react';
import { View, TextInput, Text, TextInputProps, TouchableOpacity } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  isPassword?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  isPassword = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="w-full mb-3.5">
      {label ? (
        <Text className="text-zinc-400 text-[12px] font-medium mb-1.5">
          {label}
        </Text>
      ) : null}
      <View
        className={`w-full h-[44px] bg-[#121212] border ${
          error
            ? 'border-rose-500'
            : isFocused
            ? 'border-neon-fuchsia'
            : 'border-[#262626]'
        } rounded-lg flex-row items-center px-3.5`}
      >
        <TextInput
          placeholderTextColor="#71717a"
          className="flex-1 text-white text-[14px] h-full"
          secureTextEntry={isPassword && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            className="p-1"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text className="text-[13px] text-zinc-400 font-semibold">
              {showPassword ? 'Masquer' : 'Afficher'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {error && <Text className="text-rose-500 text-[12px] mt-1 font-normal">{error}</Text>}
    </View>
  );
};
