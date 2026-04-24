import { Alert, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

const AddUser = () => {
    const [nome, setNome] = useState(""); 
    const [email, setEmail] = useState(""); 
    const [telefono, setTelefono] = useState(""); 
    const isValidNumber =  /^\+?[0-9]{10,14}$/;
    const isValidEmail = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/;

    const handleAdd = ()=>{
        if(!nome||!email||!telefono){
            Alert.alert("Errore!", "Tutti i campi devono essere compilati",[
                {
                    text: 'Cancel',
                    onPress:()=>Alert.alert("Ok"),
                    style: 'cancel'
                }
            ],{
                cancelable:true,
                onDismiss: ()=>Alert.alert('Clicca fuori dalla finestra di dialogo per uscire')
            })
        }
        if(!isValidEmail.test(email)||!isValidNumber.test(telefono)){
            Alert.alert("Errore!", "Email o numero di telefono non validi",[{
                text: 'Cancel',
                onPress:()=>Alert.alert("Riprova"),
                style: 'cancel'
            }])
        }
        Alert.alert("Successo!", "Dati inviati")
        setNome('');
        setEmail('');
        setTelefono('');
    }

    const handleReset = ()=>{
        setNome('');
        setEmail('');
        setTelefono(''); 
    }
    return (
    <KeyboardAvoidingView 
    behavior={Platform.OS === 'ios'? 'padding': 'height'}
    style = {styles.container}
    >
        <View style = {styles.card}>

        <Text style = {styles.text}>Compila i campi:</Text>
        <View style = {styles.inputContainer}>
            <Text aria-label='Label per il nome' nativeID='labelNome' style = {styles.text} >Nome</Text>
            <TextInput
            style = {styles.input}
            value={nome}
            onChangeText={newName=>setNome(newName)}
            placeholder='Inserire il nome e il cognome'
            keyboardType='default'
            />
        </View>
        <View style = {styles.inputContainer}>
            <Text aria-label='Label per email' nativeID='labelEmail' style = {styles.text} >Email:</Text>
            <TextInput
            style = {styles.input}
            value={email}
            onChangeText={newEmail=>setEmail(newEmail)}
            placeholder='example@gmail.com'
            keyboardType='email-address'
            />
        </View>
        <View style = {styles.inputContainer}>
            <Text aria-label='Label per telefono' nativeID='labelTelefono' style = {styles.text} >Telefono:</Text>
            <TextInput
            style = {styles.input}
            value={telefono}
            onChangeText={newTel=>setTelefono(newTel)}
            placeholder='es: 3412395673'
            keyboardType='phone-pad'
            />
        </View>
        <View>

        <Pressable  style = {styles.btnDone} onPress={handleAdd}>
            <Text style = {styles.text}>Invia i dati</Text>
        </Pressable>
        </View>
        <Pressable  style = {styles.btnDone} onPress={handleReset}>
            <Text style = {styles.text}>Resetta i campi</Text>
        </Pressable>
        </View>
    </KeyboardAvoidingView>
  )
}

export default AddUser; 

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffe4b5",
        justifyContent: "center",
        alignItems: "center",
    },
    card: {
        
        backgroundColor: "white",
        borderRadius: 8,
        paddingVertical: 30,
        paddingHorizontal: 25,
        width: "90%",
        elevation: 40,
    },
    text: {
        fontWeight: "bold",
        textAlign: "center", 
        color: "black",
    }, 
    inputContainer: {
        marginBottom: 16,
    },
    input: {
        // Smusso gli angoli di ogni campo di input
        borderRadius: 8,
        // Setto a nero il colore del bordo
        borderColor: "black",
        // Imposto l'altezza del bordo a 1 
        // Senza questa prop il bordo non viene mostrato 
        borderWidth: 1,
        padding: 10,
        marginTop: 5,
        backgroundColor: "white",
        
    },
    btnDone: {
        backgroundColor: "#1e1eced3",
        borderRadius: 10,
        padding: 10, 
        marginBottom: 5,
    }




})