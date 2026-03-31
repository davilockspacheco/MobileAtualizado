import { View, Image, StyleSheet } from "react-native";

export default function Imagens() {
  return (
    <View style={styles.viewImg}>
      <Image style={styles.img}
        source={require('../Images/login.webp')}
      />
      <Image style={styles.img}
        source={require('../Images/login.webp')}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  img: {
    width: 150,
    height: 50,
  },
  viewImg: {
    flexDirection: 'row',
    alignContent: 'space-around',
    gap: 20
  },
});

  // img: {
  //   width: 150,
  //   height: 50,
  // },
  // viewImg: {
  //   flexDirection: 'row',
  // },