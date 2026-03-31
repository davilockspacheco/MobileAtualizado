import { View, Text, Image, StyleSheet, TextInput, Button } from "react-native";

export default function Profile() {
    return (
        <View>
            {/* <Image style={styles.img}
            source={require('../Images/login.webp')}
            /> */}

        </View>
    )
}

export function Davi() {
    return (
        <View>
            <Text>
                Meu Centro
            </Text>
            <TextInput
                style={styles.input}
                placeholder="Login"
            />
            <Button
                title="Login"
            // onPress={}
            />
        </View>
    )
}

export function Person() {
    return (
        <View>
            <Text>
                Meu Rodapé
            </Text>

        </View>
    )
}

const styles = StyleSheet.create({
    img: {
        width: 250,
        height: 100,
    },
    input: {
        borderWidth: 1,
        borderRadius: 5
    }
})

