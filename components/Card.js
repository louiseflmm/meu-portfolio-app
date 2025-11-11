import { Text, View } from 'react-native';

export default function Card({ title, titleStyle, children, style }) {
  return (
    <View
      style={{
        backgroundColor: '#F5F5DC', 
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
        ...style, 
      }}
    >
      {title && (
        <Text
          style={{
            fontFamily: 'Times New Roman', 
            fontSize: 24,
            fontWeight: 'bold',
            color: '#1E3A8A',
            marginBottom: 12,
            textAlign: 'center',
            ...titleStyle, 
          }}
        >
          {title}
        </Text>
      )}
      {children}
    </View>
  );
}


export function TechBlock({ text, color = '#3B82F6', style }) {
  return (
    <View
      style={{
        backgroundColor: '#E0E7FF', 
        borderRadius: 12,
        paddingVertical: 6,
        paddingHorizontal: 12,
        marginRight: 8,
        marginBottom: 8,
        ...style,
      }}
    >
      <Text style={{ color, fontWeight: 'bold', fontSize: 14 }}>{text}</Text>
    </View>
  );
}

