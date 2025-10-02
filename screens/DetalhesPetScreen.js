import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function DetalhesPetScreen({ route }) {
  const { pet } = route.params; // recebendo os dados do pet

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source= {pet.foto} style={styles.foto} />
      <Text style={styles.nome}>{pet.nome}</Text>
      <Text style={styles.info}>Idade: {pet.idade}</Text>
      <Text style={styles.info}>Sexo: {pet.sexo}</Text>
      <Text style={styles.historia}>{pet.historia}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  foto: {
    width: 250,
    height: 250,
    borderRadius: 15,
  },
  nome: {
    marginTop: 15,
    fontSize: 24,
    fontWeight: 'bold',
  },
  info: {
    marginTop: 10,
    fontSize: 16,
  },
  historia: {
    marginTop: 15,
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
