import { View, Text, StyleSheet } from 'react-native';

function Card({ title }: { title: string }) {
  return (
    <View style={styles.card}>
      <Text>{title}</Text>
    </View>
  );
}

export default function CardsScreen() {
  return (
    <View style={styles.container}>
      <Card title="Card 1" />
      <Card title="Card 2" />
      <Card title="Card 3" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: '#ddd',
    padding: 20,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
});