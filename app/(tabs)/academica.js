import React from 'react';
import { ScrollView, Text } from 'react-native';
import Card from '../../components/Card';

export default function AcademicaScreen() {
  return (
    <ScrollView
      contentContainerStyle={{
        paddingTop: 40, 
        paddingHorizontal: 20,
      }}
      className="flex-1 bg-bege-claro"
    >

      {}
      <Card title="Formação Principal">
        <Text className="text-lg text-azul-escuro font-titulo mb-1">
          Engenharia Civil (UPE)
        </Text>
        <Text className="text-base text-texto-base font-corpo">
          Graduação em andamento.
        </Text>
      </Card>

      {}
      <Card title="Formação em TI">
        <Text className="text-lg text-azul-escuro font-titulo mb-1">
          Sistemas para Internet (UNICAP)
        </Text>
        <Text className="text-base text-texto-base font-corpo">
          Graduação em andamento.
        </Text>
      </Card>

      {}
      <Card title="Projeto de Extensão">
        <Text className="text-lg text-azul-escuro font-titulo mb-2">
          ANÁLISE DE REGRESSÃO (UPE)
        </Text>
        <Text className="text-base text-texto-base font-corpo">
          Previsão do ENADE de 2026 para os Cursos de Engenharia Civil das IES Estaduais e Federais do Nordeste Brasileiro.
        </Text>
      </Card>

      {}
      <Card title="Programa de Residência - Porto Digital">
        <Text className="text-base text-texto-base font-corpo mb-2">
          Participação no programa de residência, com experiência prática em diversas tecnologias.
        </Text>
        <Text className="text-base text-azul-escuro font-corpo mb-1">
          Tecnologias trabalhadas:
        </Text>
        <Text className="text-base text-texto-base font-corpo ml-4">
          - NoCode com Bubble{"\n"}
          - PL/SQL{"\n"}
          - Cybersecurity
        </Text>
      </Card>

    </ScrollView>
  );
}

