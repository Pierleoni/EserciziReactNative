import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

const ButtonFunctionality = () => {

    const [isShow, setIsShow] = useState(false);
    const handleSubmit = ()=>{
        setIsShow(prev=>!prev)
    }
  return (
    <View style = {styles.container}>
        <Pressable style = {styles.btn} onPress={handleSubmit}>
        <Text>Premi per cambiare il testo</Text>
        </Pressable>
        <Text>{isShow?<Text>Hello, World!</Text>: ""}</Text>
    </View>
  )
}

export default ButtonFunctionality

const styles = StyleSheet.create({
    container: {
        flex: 2,
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: 16,
    },
    btn: {
        backgroundColor: "rgba(24, 85, 206, 0.93)",
        
        padding: 10,
        margin: 16,
        // marginBottom: 16,
        height: 45,
    }
})