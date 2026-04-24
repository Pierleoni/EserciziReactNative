import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

const Counter = () => {
    const [counter, setCounter] = useState(0)
  return (
    <View style = {styles.container}>
    <Text>Numero del conteggio: {counter}</Text>
    <Pressable  style = {styles.btn1}  onPress={()=>setCounter(prev=>prev+1)}>
        <Text>Clicca qui!</Text>
    </Pressable>
    <Pressable style = {styles.btn2} onPress={()=>setCounter(0)}>
        <Text>Resetta il contatore</Text>
    </Pressable>
    </View>
  )
}

export default Counter

const styles = StyleSheet.create({
    container: {
        flex: 2,
        marginHorizontal: 10,
    }, 
    btn1: {
        backgroundColor: "rgba(14, 14, 146, 0.87)",
        alignItems: "center",
        padding: 10,

    },
    btn2: {
        backgroundColor: "#rgb(180, 17, 17)",
        alignItems: "center",
        padding: 10,
    }
})