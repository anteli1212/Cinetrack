import { View, Text, FlatList, StyleSheet } from 'react-native';
import FilmeCard from '../filmes.jsx';

export default function Animacao() {
  const filmes = [
    {
      id: '1',
      capa: 'https://m.media-amazon.com/images/M/MV5BYzU1YzEwOTEtY2IzNC00ODBhLWEwZTYtMzNmZDdjODBkMTU3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'Coraline',
      anoLanc: '2009',
    },
    {
      id: '2',
      capa: 'https://m.media-amazon.com/images/M/MV5BMTk1MTY1NjU4MF5BMl5BanBnXkFtZTcwNjIzMTEzMw@@._V1_FMjpg_UX1000_.jpg',
      titulo: 'Noiva do Cadáver',
      anoLanc: '2005',
    },
    {
      id: '3',
      capa: 'https://m.media-amazon.com/images/M/MV5BYTk5M2U1MzQtNDFiMy00Y2Y3LThlOTQtZDVlYjkxNGM1ZTUzXkEyXkFqcGc@._V1_.jpg',
      titulo: 'Bob Esponja: O Filme',
      anoLanc: '2004',
    },
    {
      id: '4',
      capa: 'https://m.media-amazon.com/images/M/MV5BYTU3NWJlOTctMzY3Yy00YWE2LWI1NWQtZDIzMDc4YmVlNDEwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'Gato de Botas 2: O Último Pedido',
      anoLanc: '2022',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.mainText}>💫 Animações 💫</Text>

      <FlatList
        data={filmes}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listaFilmes}
        renderItem={({ item }) => (
          <FilmeCard
            capa={item.capa}
            titulo={item.titulo}
            anoLanc={item.anoLanc}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: '100%',
    backgroundColor: '#1a1606ff',
  },
  mainText: {
    textAlign: 'center',
    marginTop: 60,
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffffff',
  },
  listaFilmes: {
    marginTop: 30,
    paddingBottom: 100,
  },
});
