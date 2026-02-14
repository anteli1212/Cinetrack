import { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function FilmeCard({capa, titulo, anoLanc}){
    const [nota, setNota] = useState();

    return(
        <View style={styles.background}>
            <View style={styles.viewNotas}>
                <Text style={styles.notaTexto}>⭐Nota:</Text>
                <TextInput style={styles.notaTextInput}
                placeholder="5.0"
                value={nota}
                onChangeText={(valor) => setNota({valor})}/> 
            </View>
            <Image source={{uri: capa}} style={styles.capa}/>
            <Text style={styles.titulo}>{titulo}</Text>
            <Text style={styles.anoLanc}>{anoLanc}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    background:{
        alignItems: 'center',
        width: 180,
        height: 300,
        borderRadius: 15,
        marginBottom: 15
    },
    capa:{
        width: 130,
        height: 200,
        borderRadius: 5,
    },
    titulo:{
        marginTop: 8,
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
        textAlign: 'center'
    },
    anoLanc:{
        fontSize: 15,
        color: '#FFF'
    },
    viewNotas: {
        borderRadius: 10,
        width: 130,
        height: 30,
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        justifyContent: 'center',
        marginBottom: 5
    },
    notaTexto: {
        color: '#FFD700',
        fontSize: 14,
        marginRight: 6,
    },
    notaTextInput: {
        color: '#ffffffff',
        fontSize: 14,
        width: 40,
        textAlign: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#FFD700',
        padding: 0,
    },
})