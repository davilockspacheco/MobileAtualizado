import { StyleSheet, Text, View, Image, } from 'react-native';
import { Button, Card } from 'react-native-paper';
import {drivers} from './data/drivers';
export default function App() {

  // const motorista = drivers[0]

  return (
    <View style={styles.container}>
      <Text style={styles.txt}>Titulo</Text>
      <Card>
        <Card.Cover source={{ uri: drivers.image }} />
        <Card.Content style={styles.cards}>
          <Text style={styles.txt}>{drivers.name}</Text>
          <Text style={styles.txt}>{drivers.description}</Text>
          <Text style={styles.txt}>{drivers.team}</Text>
          <Text style={styles.txt}>{drivers.country}</Text>
          <Text style={styles.txt}>{drivers.stars}</Text>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  txt: {
    fontSize: 20
  },
})

