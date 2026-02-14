import { View, Text, FlatList, StyleSheet } from 'react-native';
import FilmeCard from '../filmes.jsx';

export default function Anime() {
  const filmes = [
    {
      id: '1',
      capa: 'https://m.media-amazon.com/images/M/MV5BMWU1OGEwNmQtNGM3MS00YTYyLThmYmMtN2FjYzQzNzNmNTE0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'Demon Slayer',
      anoLanc: '2019 - 2024',
    },
    {
      id: '2',
      capa: 'https://m.media-amazon.com/images/M/MV5BYTgyZDhmMTEtZDFhNi00MTc4LTg3NjUtYWJlNGE5Mzk2NzMxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'Death Note',
      anoLanc: '2006 - 2007',
    },
    {
      id: '3',
      capa: 'https://m.media-amazon.com/images/M/MV5BN2VlNTdlMzQtYzE5OC00YmYwLTgyZTItYjEzMWY0ZDNjMTJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'Dragon Ball Z',
      anoLanc: '1996 - 2003',
    },
    {
      id: '4',
      capa: 'https://m.media-amazon.com/images/M/MV5BMTNjNGU4NTUtYmVjMy00YjRiLTkxMWUtNzZkMDNiYjZhNmViXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'One Piece',
      anoLanc: '1999 -',
    },
    {
      id: '5',
      capa: 'https://m.media-amazon.com/images/M/MV5BOTFiNzRiOWEtYTQwNy00NmRiLWE0ZWYtNTE0YjExZjFmZjkwXkEyXkFqcGc@._V1_.jpg',
      titulo: 'A Voz do Silêncio',
      anoLanc: '2016',
    },
    {
      id: '6',
      capa: 'https://m.media-amazon.com/images/M/MV5BNGYzMjBhMTMtM2Q4YS00OGMyLTk2ZWItYTg3MDk2YWIxNmVkXkEyXkFqcGc@._V1_.jpg',
      titulo: 'Tokyo Revengers',
      anoLanc: '2021 -',
    },
    {
      id: '7',
      capa: 'https://m.media-amazon.com/images/M/MV5BYmIxNDIxMDgtNTk5Mi00YzYyLWI2ZjgtMmUxZmEwOWExOTJlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      titulo: 'Charlotte',
      anoLanc: '2015 - 2016',
    },
    {
      id: '8',
      capa: 'https://m.media-amazon.com/images/M/MV5BZWI2NzZhMTItOTM3OS00NjcyLThmN2EtZGZjMjlhYWMwODMzXkEyXkFqcGc@._V1_.jpg',
      titulo: 'Tokyo Ghoul',
      anoLanc: '2014',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.mainText}>💥 Animes 💥</Text>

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
    backgroundColor: '#1A1126',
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
