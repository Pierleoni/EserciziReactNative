import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const HelloWorld = () => {
  return (
    <View style = {styles.container}>
      <Text>Hello, World!</Text>
    </View>
  )
}

export default HelloWorld;

const styles = StyleSheet.create({
    container : {
        // flex: 3,
        flexDirection: 'row',
        backgroundColor: "#23b2f4",
        alignItems: "center",
        justifyContent: "center",
        height: 100,
        width: 100,
        // margin: 20,
        marginRight: 50,
        marginTop: 0,

    },
})