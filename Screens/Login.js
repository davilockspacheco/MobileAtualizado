import { View, StyleSheet, Text, TextInput, Button, Image } from "react-native"

export default function Login() {
    return (
        <View style={styles.containerProfile}>
            <View style={styles.viewimg}>
                <Image
                    style={styles.img}
                    source={require('../Images/sta.png')}
                />
                <Text style={styles.titulo}>
                    Santa Marta - Loja de Roupas
                </Text>
                <Text style={styles.subtitulo}>
                    FAÇA JÁ O SEU LOGIN!!!
                </Text>
            </View>

            <View style={styles.divisao}>
                <TextInput style={styles.txtinput}
                    placeholder="Email"
                />

                <TextInput style={styles.txtinput}
                    placeholder="Senha"
                    secureTextEntry={true}
                />
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Entrar"
                    color="#6baeffff"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    containerProfile: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F8F9FA'
    },
    viewimg: {
        alignItems: 'center',
        marginBottom: 40
    },
    titulo: {
        color: '#2C3E50',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10
    },
    subtitulo: {
        color: '#7F8C8D',
        fontSize: 16,
        fontStyle: 'italic'
    },
    divisao: {
        width: '100%',
        marginBottom: 20,
    },
    txtinput: {
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 8,
        padding: 15,
        height: 50,
        width: '100%',
        marginBottom: 15,
        backgroundColor: '#FFFFFF',
        fontSize: 16
    },
    buttonContainer: {
        width: '100%',
        marginTop: 10
    }
}); 
