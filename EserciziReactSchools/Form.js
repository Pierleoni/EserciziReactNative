import { Alert, Button, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

const Form = () => {
    const [name, setName] = useState('');
    const [telefono, setTelefono] = useState('');
    const isValidNum =   /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$ /;
    // function onValideteName(input) {
    //     if(!input){
    //         setName(''); 
    //         return Alert.alert("Errore!Il campo è obbligatorio")

    //     }
    //     setName(input); 
    //     return Alert.alert(input);
        
    // }
    // function onValidateTel(input) {
    //     if (!input){
    //         setTelefono('');
    //         return Alert.alert("Errore! Il campo è obbligatorio"); 
    //     }
    //     if (isValidNum.test(telefono)){
    //         setTelefono(input);
    //         return Alert.alert(input)
    //     }
    // };

    function onSubmit(){
        if (!name || !telefono){
            return Alert.alert("Errore! i campi devono essere compilati")
        }
        if (isValidNum.test(telefono)){
            setTelefono(telefono); 
            // return Alert.alert(inputTel);
        }
        
        return Alert.alert(`Nome : ${name}.\nTelefono : ${telefono}`);
    }
    function onDelete() {
        setName('');
        setTelefono('');
    }
  return (
    <KeyboardAvoidingView behavior= {Platform.OS === "ios"? "padding": "height"}
    style = {styles.container}>
    <View style = {styles.inputContainer}>
        <Text >Qual è il tuo nome?</Text>
        <TextInput
        style = {styles.input}
        value={name}
        placeholder='Digita il tuo nome'
        onChangeText={(newName)=>setName(newName)}
        />
    </View>
    <View style = {styles.inputContainer}>
        <Text>Qual'è il tuo numero di telefono</Text>
        <TextInput
        style = {styles.input}
        value={telefono}
        placeholder='Digita il numero di telefono'
        onChangeText={(newTel)=>setTelefono(newTel)}
        keyboardType='phone-pad'
        />
    </View>
        <Pressable style = {styles.btnEnter} onPress={onSubmit}>
            <Text>Invia i dati</Text>
        </Pressable>
        <Pressable  style = {styles.btnReset} onPress={onDelete}>
            <Text>Resetta tutti i campi</Text>
        </Pressable>
    </KeyboardAvoidingView>
  )
}

export default Form

const styles = StyleSheet.create({
    container: {
        flex:2,
    },
    inputContainer: {
        marginBottom: 16,

    },
    input: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        padding: 10,
    },

    btnEnter: {
        backgroundColor: "rgba(24, 85, 206, 0.93)",
        alignItems: "center",
        padding: 10,
        margin: 16,
        marginBottom: 16,
        height: 45,
        
    },
    btnReset: {
        backgroundColor: "rgba(208, 14, 14, 0.8)",
        alignItems: "center",
        padding: 10,
        margin: 16,
        height: 45,
        
    }
})