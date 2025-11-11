import { Image, ScrollView, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 24,
        backgroundColor: '#F5F5DC', 
      }}
    >
      {}
      <Image
        source={require('../../assets/images/louise.jpg')}
        style={{
          width: 250,
          height: 250,
          borderRadius: 125,
          marginBottom: 26,
          borderWidth: 2.5,
          borderColor: '#1E3A8A', 
        }}
      />

      {}
      <Text
        style={{
          fontFamily: 'Times New Roman',
          fontSize: 30,
          color: '#1E3A8A',
          textAlign: 'center',
          marginBottom: 20,
        }}
      >
        Louise Flammarion
      </Text>

      {}
      <View
        style={{
          width: '100%',
          backgroundColor: '#E6D8AD', 
          padding: 16,
          borderRadius: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 3,
          elevation: 5,
          marginBottom: 40,
          borderLeftWidth: 4,
          borderLeftColor: '#1E3A8A', 
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: '#1E3A8A',
            fontWeight: 'bold',
            textAlign: 'flex-start',
            marginBottom: 8,
          }}
        >
          Tecnóloga em Sistemas para Internet (UNICAP)
        </Text>
        <Text
          style={{
            fontSize: 17.5,
            color: '#1E3A8A',
            fontWeight: 'bold',
            textAlign: 'flex-start',
          }}
        >
          Bacharelanda em Engenharia Civil (UPE)
        </Text>
      </View>
    </ScrollView>
  );
}
