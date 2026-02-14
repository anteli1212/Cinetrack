import { View, Text, FlatList, StyleSheet } from 'react-native';
import FilmeCard from '../filmes.jsx';

export default function Serie() {
  const filmes = [
    {
      id: '1',
      capa: 'https://m.media-amazon.com/images/M/MV5BNjdlNjdlOTQtY2U2OC00ZDQ0LTlhMTktZmZiZTE1OTUyZDhmXkEyXkFqcGc@._V1_.jpg',
      titulo: 'Família Adams',
      anoLanc: '1991',
    },
    {
      id: '2',
      capa: 'https://m.media-amazon.com/images/M/MV5BMjg2NmM0MTEtYWY2Yy00NmFlLTllNTMtMjVkZjEwMGVlNzdjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'Stranger Things',
      anoLanc: '2016 -',
    },
    {
      id: '3',
      capa: 'https://m.media-amazon.com/images/M/MV5BOTU2YmM5ZjctOGVlMC00YTczLTljM2MtYjhlNGI5YWMyZjFkXkEyXkFqcGc@._V1_.jpg',
      titulo: 'Friends',
      anoLanc: '1994 - 2004',
    },
    {
      id: '4',
      capa: 'https://m.media-amazon.com/images/M/MV5BZjQwYzBlYzUtZjhhOS00ZDQ0LWE0NzAtYTk4MjgzZTNkZWEzXkEyXkFqcGc@._V1_.jpg',
      titulo: 'The Office',
      anoLanc: '2005 - 2013',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.mainText}>🎞️ Séries 🎞️</Text>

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
    backgroundColor: '#0E1A2B',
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
