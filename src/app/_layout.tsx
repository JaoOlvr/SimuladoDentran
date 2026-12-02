import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View } from 'react-native';
import { useFonts } from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';
import { CompanyIntroOverlay } from '../components/CompanyIntroOverlay';
import { useIntroStore } from '../features/app/introState';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    ...Ionicons.font,
  });
  const introConcluida = useIntroStore((s) => s.introConcluida);
  const marcarIntroConcluida = useIntroStore((s) => s.marcarIntroConcluida);

  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        style="light"
        backgroundColor={introConcluida ? '#1E40AF' : '#0B3440'}
      />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1E40AF',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: '800',
          },
          contentStyle: {
            backgroundColor: '#F8FAFC',
          },
        }}
      >
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="alunos/novo"
          options={{
            title: 'Novo Aluno',
          }}
        />
        <Stack.Screen
          name="alunos/[id]"
          options={{
            title: 'Perfil do Aluno',
          }}
        />
        <Stack.Screen
          name="alunos/[id]/evolucao"
          options={{
            title: 'Evolução e Estatísticas',
          }}
        />
        <Stack.Screen
          name="simulado/novo"
          options={{
            title: 'Preparar Simulado',
          }}
        />
        <Stack.Screen
          name="simulado/[id]"
          options={{
            title: 'Simulado Prático',
            headerBackVisible: false,
          }}
        />
        <Stack.Screen
          name="simulado/[id]/resultado"
          options={{
            title: 'Resultado Final',
            headerBackVisible: false,
          }}
        />
      </Stack>

      {!introConcluida && (
        <CompanyIntroOverlay onFinish={marcarIntroConcluida} />
      )}
    </View>
  );
}
