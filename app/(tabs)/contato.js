import React from "react";
import { ScrollView, Text, TouchableOpacity, View, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const ContatoButton = ({ icon, label, url }) => (
  <TouchableOpacity
    onPress={() => Linking.openURL(url)}
    style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#ECD9A0", 
      paddingVertical: 16,
      paddingHorizontal: 24,
      borderRadius: 20,
      marginBottom: 16,
      width: "100%",
    }}
  >
    <Ionicons name={icon} size={28} color="#000" style={{ marginRight: 12 }} />
    <Text style={{ fontSize: 18, fontWeight: "bold", color: "#000" }}>
      {label}
    </Text>
  </TouchableOpacity>
);

export default function ContatoScreen() {
  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
        paddingTop: 60,
        paddingHorizontal: 24,
        alignItems: "center",
        backgroundColor: "#F5F5DC", 
      }}
    >
      <Text style={{ fontSize: 32, fontWeight: "bold", color: "#1E3A8A", marginBottom: 16, textAlign: "center" }}>
        Contato
      </Text>

      <Text style={{ fontSize: 16, color: "#1E3A8A", textAlign: "center", marginBottom: 32 }}>
        Entre em contato comigo ou confira meus perfis profissionais:
      </Text>

      <ContatoButton
        icon="mail-outline"
        label="Enviar E-mail"
        url="mailto:louiseflammarion@gmail.com"
      />

      <ContatoButton
        icon="logo-linkedin"
        label="Linkedin"
        url="https://www.linkedin.com/in/louiseflmm"
      />

      <ContatoButton
        icon="logo-github"
        label="GitHub"
        url="https://github.com/louiseflmm"
      />

      <ContatoButton
        icon="logo-whatsapp"
        label="WhatsApp"
        url="https://wa.me/5581993195329"
      />

      <ContatoButton
        icon="document-text-outline"
        label="Currículo Lattes"
        url="http://lattes.cnpq.br/0943941510953966"
      />
    </ScrollView>
  );
}




