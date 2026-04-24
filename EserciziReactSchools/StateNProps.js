import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

const StateNProps = () => {
  const [time, setTime] = useState(0);

  return (
    <View style = {styles.container}>
      <Text>Hai premuto il bottone: {time} time(s)</Text>
      <Pressable style = {styles.button} onPress={()=>setTime(prev=>prev+1)}>

      <Text>Premi</Text>
      </Pressable>
    </View>
  )
}

export default StateNProps;

const styles = StyleSheet.create({
  container:{
    flex:2,
    alignContent: "center",
  },
  button:{
    backgroundColor: "red",
    marginHorizontal: 30,
    padding: 10,
  },
})