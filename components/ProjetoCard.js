import React from 'react';
import { View, Text, Image, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProjetoCard = ({ titulo, descricao, imagem, link }) => {
  return (
    <View className="w-full bg-white p-4 rounded-2xl shadow-lg mb-6 overflow-hidden">
      
      {}
      {}

      <Text className="text-xl font-bold text-azul-principal mt-4">
        {titulo}
      </Text>
      <Text className="text-base text-texto-secundario my-2">
        {descricao}
      </Text>

      <TouchableOpacity
        className="flex-row items-center bg-azul-secundario p-3 rounded-lg mt-2 justify-center"
        onPress={() => Linking.openURL(link)}
      >
        <Ionicons name="link" size={18} color="white" />
        <Text className="text-white font-bold ml-2">Ver Projeto</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProjetoCard;
