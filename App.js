import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Container chính
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  // Square (hình vuông)
  square: {
    width: 200,
    height: 200,
    backgroundColor: '#26a69a',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  // Text
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});

export default function App() {
  return (
    <View style={styles.container}>
      {/* Square với background color */}
      <View style={styles.square}>
        {/* Text child bên trong square */}
        <Text style={styles.text}>Hello, world</Text>
      </View>
    </View>
  );
}