import { Alert, KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

const Form2 = () => {
    const [name, setName] = useState(''); 
    const [cognome, setCognome] = useState(''); 
    const [tel, setTel] = useState('');
    const [email, setEmail] = useState('');
    const isValidNumber =  /^\+?[0-9]{10,14}$/
    const isValidEmail = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/
    const handleSubmit = ()=>{
        if (!name||!cognome||!tel||!email){
            return Alert.alert("Errore!", "Tutti i campi devono essere compilati")
        }
        if (!isValidNumber.test(tel) || !isValidEmail.test(email) ){
            return Alert.alert("Errore!", "L'email o il numero di cellulare inseriti non sono corretti.",[{
                text: 'Cancel',
                onPress: ()=>console.log('Riprova'),
                style: 'cancel'
            }])
        };
        Alert.alert(
            "Dati inseriti correttamente",
            `Nome: ${name}\nCognome: ${cognome}\nTelefono: ${tel}\nEmail: ${email}`);
        setName(''); 
        setCognome('');
        setTel('');
        setEmail('');
        };

        const handleDelete = ()=>{
            setName(''); 
            setCognome('');
            setTel('');
            setEmail('');
        }
    return (
    <KeyboardAvoidingView style = {styles.container}>
        <Text style = {styles.text}>Compila i campi</Text>

    <View style = {styles.inputContainer}>
        <TextInput
        placeholder='Nome(es:MariaLuisa)'
        value={name}
        onChangeText={newName=>setName(newName)}
        />
        <TextInput
        placeholder='Cognome (es:Dicaprio)'
        value={cognome}
        onChangeText={newCognome=>setCognome(newCognome)}
        />
        <TextInput
        placeholder='Numero di telefono...'
        value={tel}
        keyboardType='phone-pad'
        onChangeText={newTel=>setTel(newTel)}
        />
        <TextInput
        placeholder='Indirizzo email...'
        value={email}
        keyboardType='email-address'
        onChangeText={newEmail=>setEmail(newEmail)}
        />
    </View>
    <Pressable style = {styles.btnEnter} onPress={handleSubmit}>
        <Text style = {styles.text}>Invia i dati</Text>
    </Pressable>
    <Pressable style = {styles.btnReset} onPress={handleDelete}>
        <Text style = {styles.text}>Resetta i campi</Text>
    </Pressable>
    </KeyboardAvoidingView>
  )
}

export default Form2

const styles = StyleSheet.create({
        container: {
        flex:10,
    },
    text: {
        fontWeight: "bold",
        textAlign: "center"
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