import React from "react";
import { ScrollView, Text, View, TouchableOpacity, Linking } from "react-native";

const projetos = [
  {
    titulo: "CONVERSORES",
    descricao: "Site feito para conversão de valores de moeda, temperatura e medida, feito com NextJS.",
    link: "https://prog-web2025.vercel.app/",
  },
  {
    titulo: "COMPONENTE DADO",
    descricao: "Site trabalhando com um componente de um dado usando NextJS.",
    link: "https://dado-app.vercel.app/",
  },
  {
    titulo: "JOGO DO DADO",
    descricao: "Site de um jogo de dados para dois jogadores, criado em NextJS.",
    link: "https://dado-app-atv2.vercel.app/",
  },
];

export default function ProjetosScreen() {
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        paddingTop: 30, 
        paddingHorizontal: 24,
        backgroundColor: "#F5F5DC", 
      }}
    >
      {}
      <Text
        style={{
          fontFamily: "Times New Roman",
          fontSize: 32,        
          fontWeight: "bold",
          color: "#1E3A8A",    
          textAlign: "center",
          marginBottom: 24,
        }}
      >
        Meus Projetos
      </Text>

      {}
      {projetos.map((projeto, index) => (
        <View
          key={index}
          style={{
            backgroundColor: "#ECD9A0", 
            padding: 20,
            borderRadius: 20,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 5,
            elevation: 3,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: "#1E3A8A",
              marginBottom: 8,
            }}
          >
            {projeto.titulo}
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: "#1E3A8A",
              marginBottom: 12,
            }}
          >
            {projeto.descricao}
          </Text>

          <TouchableOpacity
            onPress={() => Linking.openURL(projeto.link)}
            style={{
              backgroundColor: "#1E3A8A", 
              paddingVertical: 12,
              borderRadius: 12,
            }}
          >
            <Text
              style={{
                color: "#FFF",
                fontSize: 16,
                fontWeight: "600",
                textAlign: "center",
              }}
            >
              Ver Projeto
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

