import React from 'react';
import {Text, StyleSheet, View, Image} from 'react-native';

const App = () => {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Basic React Native</Text>
      {/* Logo 1 */}
      <View style={[styles.logoBox, {backgroundColor: 'white'}]}>
        <Image
          style={styles.logo}
          source={{uri: 'https://reactnative.dev/img/tiny_logo.png'}}
        />
      </View>
      {/* Logo 2 */}
      <View style={[styles.logoBox, {backgroundColor: 'white'}]}>
        <Image
          style={styles.logo}
          source={{uri: 'https://reactnative.dev/img/tiny_logo.png'}}
        />
      </View>
      {/* Tanda Plus */}
      <View style={styles.plusContainer}>
        <View style={styles.plusVertical} />
        <View style={styles.plusHorizontal} />
      </View>
    </View>
  );
};

export default App;

// Link foto yang digunakan:
// https://reactnative.dev/img/tiny_logo.png

const styles = StyleSheet.create({
  title: {
    backgroundColor: 'blue',
    color: 'red',
    fontSize: 30,
    textAlign: 'center',
    fontWeight: '600',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  logoBox: {
    width: 80,
    height: 80,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  logo: {
    width: 60,
    height: 60,
  },
  plusContainer: {
    width: 80,
    height: 80,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusVertical: {
    position: 'absolute',
    width: 10,
    height: 80,
    backgroundColor: 'black',
    left: 35,
    top: 0,
    borderRadius: 4,
  },
  plusHorizontal: {
    position: 'absolute',
    width: 80,
    height: 10,
    backgroundColor: 'black',
    top: 35,
    left: 0,
    borderRadius: 4,
  },
});
