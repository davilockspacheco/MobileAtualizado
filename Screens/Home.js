import { View, Text, Image, StyleSheet, TextInput} from "react-native";
import Buttons from "./Button";
export default function Home() {
    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.titulo}>Cardápio</Text>
            </View>
            <View style={styles.divisao}>
                <View>
                    <Image
                        style={styles.img}
                        source={require('../Images/x1.jpg')} />
                    <Text> Triple Chesse Burguer </Text>
                    <Image
                        style={styles.img}
                        source={require('../Images/x2.jpg')} />
                    <Text> Triple Chesse Burguer </Text>
                    </View>
                    <View>
                        <Image
                            style={styles.img}
                            source={require('../Images/x3.webp')} />
                        <Text> Duplo Bacon Chesse</Text>
                        <Image
                            style={styles.img}
                            source={require('../Images/x4.jpg')} />
                        <Text>Chicken Burguer</Text>
                    </View>
            </View>
            <View>
                <TextInput
                    style={styles.textinput}
                    placeholder="Escreva"
                />
            <Buttons/>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffffff',
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },
    titulo: {
        fontSize: 30,
    },
    img: {
        width: 170,
        height: 170,
        margin: 12
    },
    divisao: {
        flexDirection: 'row',
    },
    textinput: {
        borderWidth: 1,
        borderRadius: 5
    }
})