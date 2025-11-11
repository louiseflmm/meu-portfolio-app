import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import Card, { TechBlock } from '../../components/Card';

export default function SobreScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F5F5DC', padding: 16 }}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <Card
        title="Sobre Mim"
        titleStyle={{ fontSize: 25, fontStyle: '', textAlign: 'center' }}
      >
        <Text
          style={{
            fontSize: 15,
            color: '#1E3A8A',
            fontStyle: 'italic',
            lineHeight: 24,
            textAlign: 'flex-start',
            marginBottom: 12,
          }}
        >
          Olá! Eu sou Louise Flammarion, uma desenvolvedora de 19 anos em constante evolução, motivada a criar soluções elegantes, funcionais e intuitivas.
        </Text>
        <Text
          style={{
            fontSize: 15,
            color: '#1E3A8A',
            fontStyle: 'italic',
            lineHeight: 24,
            textAlign: 'flex-start',
          }}
        >
          Atualmente estou focada no desenvolvimento frontend e mobile, explorando novas tecnologias e transformando ideias em realidade. Sou curiosa e amo aprender constantemente.
        </Text>
      </Card>

      <Card title="Tecnologias Usadas neste App" titleStyle={{ fontSize: 22, textAlign: 'center' }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
          <TechBlock text="React Native" />
          <TechBlock text="Expo Router" />
          <TechBlock text="NativeWind v3" />
          <TechBlock text="EAS Update" />
        </View>
      </Card>
    </ScrollView>
  );
}

