import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
let array = [
    "Square 1", 
    "Square 2", 
    "Square 3", 
    "Square 4", 
    "Square 5", 
    "Square 6", 
    "Square 7", 
    "Square 8",
    "Square 9",
    "Square 10"]
const ScrollableContent = () => {
  return (
    <ScrollView >

    {array.map((item, index)=>(
        <View style = {styles.contentContainer} key={index}>
            <Text>{item}</Text>
        </View>
    ))}
    </ScrollView>
  )
}

export default ScrollableContent

const styles = StyleSheet.create({
    container: {
        flex: 2,
        paddingVertical: 16,
    },
    contentContainer: {
        
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        height:100,
        width: 100,
        marginLeft: 40,
        marginBottom: 16,
        backgroundColor: "#2fde"
    }
})