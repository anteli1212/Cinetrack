import { View, Text, FlatList, StyleSheet } from 'react-native';
import FilmeCard from '../filmes.jsx';

export default function Filme() {
  const filmes = [
    {
      id: '1',
      capa: 'https://m.media-amazon.com/images/M/MV5BYTViYTE3ZGQtNDBlMC00ZTAyLTkyODMtZGRiZDg0MjA2YThkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'Pulp Fiction: Tempos de Violência',
      anoLanc: '1994',
    },
    {
      id: '2',
      capa: 'https://m.media-amazon.com/images/M/MV5BMjAwY2Q4NjktZTkzMS00MDI2LWI1NWEtMTBkMjc5ZThmMjBlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'As Vantagens de ser Invisível',
      anoLanc: '2012',
    },
    {
      id: '3',
      capa: 'https://m.media-amazon.com/images/M/MV5BYmI4NzBmNmUtNGMyNC00MjU1LWJiMDUtZmU1OTZkNDU0ODE4XkEyXkFqcGc@._V1_QL75_UY281_CR5,0,190,281_.jpg',
      titulo: 'Efeito Borboleta',
      anoLanc: '2004',
    },
    {
      id: '4',
      capa: 'https://m.media-amazon.com/images/M/MV5BNWI5ZmY3ZmYtOTkwNC00YWFkLTg4NmMtNzgwNzFmYzk5M2NiXkEyXkFqcGc@._V1_.jpg',
      titulo: 'O Show de Truman',
      anoLanc: '1998',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.mainText}>🎥 Filmes 🎥</Text>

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
    backgroundColor: '#1e1e1e'
  },
  mainText: {
    textAlign: 'center',
    marginTop: 60,
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  listaFilmes: {
    marginTop: 30,
    paddingBottom: 100,
  },
});
