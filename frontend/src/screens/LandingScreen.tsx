import React from 'react';
import { View, Text, StatusBar, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { NetworkVisual } from '../components/NetworkVisual';

interface LandingScreenProps {
  onNavigate: (screen: 'login' | 'register') => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onNavigate }) => {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 w-full max-w-md mx-auto px-6 py-4 justify-between">
          {/* Header & Brand */}
          <View className="items-center mt-1">
            <Text className="text-3xl font-extrabold text-white tracking-tight">
              link<Text className="text-neon-fuchsia">Up!</Text>
            </Text>
            <View className="bg-[#121212] border border-[#262626] px-3 py-0.5 rounded-full mt-1.5">
              <Text className="text-zinc-400 text-[11px] font-medium tracking-wide">
                L'écosystème créatif libre
              </Text>
            </View>
          </View>

          {/* Visual Graph + Pitch compact */}
          <View className="items-center my-1">
            <NetworkVisual size="md" />

            <Text className="text-zinc-400 text-center text-[13px] leading-5 mt-2 px-2 font-normal">
              La plateforme dédiée aux <Text className="text-white font-medium">Artistes</Text>, <Text className="text-white font-medium">Beatmakers</Text>, <Text className="text-white font-medium">Rappeurs</Text> et <Text className="text-white font-medium">DA</Text> pour créer des synergies sans intermédiaire.
            </Text>
          </View>

          {/* Action Buttons bien visibles */}
          <View className="gap-2 mt-2 mb-2">
            <Button
              title="Créer un compte"
              onPress={() => onNavigate('register')}
              variant="primary"
            />
            <Button
              title="Se connecter"
              onPress={() => onNavigate('login')}
              variant="outline"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
