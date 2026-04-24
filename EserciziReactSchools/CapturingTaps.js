import { Alert, Button, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'



const CapturingTaps = () => {
    const [count, setCount] = useState(0);
    // function showAlert(msg) {
    //     if(Platform.OS !== "web"){
    //         window.alert(msg);
    //     }else{
    //         return null;
    //     }
    // }
    const handlePress = ()=>{
        setCount(prev=>prev+1);
        Alert.alert("Hello");
    }
  return (

    <View 
    // style = {styles.container}
    >
        <Text>Numero di volte che il bottone viene premuto: {count}</Text>
        {/* <Button 
        title='Premi' 
        
        onPress={handlePress}/> */}
        <TouchableOpacity style = {styles.button} onPress={handlePress}>
            <Text>Premi</Text>
        </TouchableOpacity>
    </View>
  )
}

export default CapturingTaps

const styles = StyleSheet.create({
    container: {
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: 16,
    // marginVertical: 33
    },
    button: {
        alignItems: "center",
        backgroundColor: 'blue',
        padding: 10,
    }
    
    
})