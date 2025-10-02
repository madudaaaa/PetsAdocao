import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';

// Dados de exemplo
const pets = [
  { id: '1', nome: 'Luna', idade: '2 anos', sexo: 'Fêmea', foto: require('../assets/img/dogfemea.jpg'), historia: 'Amigável e brincalhona.' },
  { id: '2', nome: 'Thor', idade: '3 anos', sexo: 'Macho', foto: require('../assets/img/dogmacho.jpg'), historia: 'Gosta de passeios longos.' },
  { id: '3', nome: 'marry', idade: '3 anos', sexo: 'femea', foto: require('../assets/img/gatofemea.jpg'), historia: 'Gosta de passeios no parque.' },
];

export default function ListaPetsScreen({ navigation }) {

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('DetalhesPet', { pet: item })}
    >
      <Image source={item.foto} style={styles.foto} />
      <Text style={styles.nome}>{item.nome}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={pets}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2} // para exibir em grade
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  card: {
    flex: 1,
    margin: 5,
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 10,
    borderRadius: 10,
  },
  foto: {
    width: 120,
    height: 120,
    borderRadius: 10,
  },
  nome: {
    marginTop: 5,
    fontWeight: 'bold',
  },
});
