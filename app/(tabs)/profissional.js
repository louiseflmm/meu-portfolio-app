import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../../components/Card';

export default function ProfissionalScreen() {
  return (
    <ScrollView
      contentContainerStyle={{
        paddingTop: 30,
        paddingHorizontal: 20 
      }}
      className="flex-1 bg-azul-fundo p-6"
    >
      <Card title="Experiência">
        <View className="items-center justify-center p-6 bg-azul-fundo rounded-lg">
          <Ionicons name="search" size={40} color="#004e98" />
          <Text className="text-xl text-texto-principal text-center font-bold mt-4">
            Em busca de oportunidades!
          </Text>
          <Text className="text-base text-texto-secundario text-center mt-2">
            Estou aberta a propostas e pronta para aplicar meus conhecimentos em projetos desafiadores.
          </Text>
        </View>
      </Card>
    </ScrollView>
  );
}

