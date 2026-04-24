import { Alert, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

const CustomComponent = () => {
  return (
    <View style = {styles.container}>
        <TouchableOpacity style = {styles.button} onPress={()=>Alert.alert("Hello!")}>

        <Text>Say Hello</Text>
        </TouchableOpacity>
    </View>
  )
}


export const CustomComponent2 = ()=>{
    const [text, setText] = useState(); 
    return(
        <View style = {styles.container}>
            <Pressable 
            style = {styles.button}
            hitSlop={{bottom: 15, top: 5, left: 10, right: 15}}
            onPress={()=>Alert.alert('Bravo!')}>
            <Text>Premi</Text>
            </Pressable>
        </View>
    )
}

export default CustomComponent

const styles = StyleSheet.create({
    container: {
        flex: 2,

        marginHorizontal: 10,
        alignItems: "center",
        
    },
    button: {
        alignItems: "center",
        backgroundColor: "red",
        color: "white",
        padding: 10,
    }
})