import { FlatList, KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
const BASE_URL = "https://jsonplaceholder.typicode.com/users"
const WorkingApi = () => {
    const [users, setUsers] = useState([]);
    const [user, setUser] = useState('');
    // Simulo chiamata di GET al database 
    // Dichiaro effetto
    useEffect(()=>{
        // Dichiaro funzione asincrona
        const getUsers = async () => {
            // Eseguo la fetch all'URL specificato sopra e salvo questa operazione in una variabile
            const response = await fetch(BASE_URL); 
            // Attendo la risposta della fetch e quando arriva la converto in JSON e la salvo in una variabile
            const data = await response.json(); 
            // Aggiorno lo stato con l'oggetto JSON appena restituito
            setUsers(data);
        }
        // Invoco la funzione asincrona
        getUsers();
    // Lascio il dependency array vuoto in modo che la fetch venga eseguita solo al primo render del componente
    },[]);

    // Simulo una chiamata di POST
    function onSubmit() {
        // Creo un nuovo oggetto che rappresenta l'utente aggiunto
        const newUser = {
            // L'id ha il valore dell timestamp di adesso
            id: Date.now(),
            // Aggiungo un campo name il cui valore è il valore corrente dello stato
            name: user

        }
        // Aggiorno l'array di utenti: espando l'array con gli utenti già inseriti in questo modo evito perdita dei dati 
        // E aggiungo infine il nuovo utente
        setUsers(prevUsers =>[...prevUsers, newUser]);
        // Infine svuoto il campo di input
        setUser('');
    }
  return (
    <KeyboardAvoidingView style = {styles.container}>
        <View>
        <Text>Inserisci un utente</Text>
        </View>
        <View >
            <TextInput
            style = {styles.input}
            placeholder='Inserire il nome'
            value={user}
            onChangeText={(newUser)=>setUser(newUser)}


            />
        </View>
        <Pressable style = {styles.btnEnter} onPress={onSubmit}>
            <Text>Aggiungi l'utente</Text>
        </Pressable>
    
    <FlatList
    data={users}
    keyExtractor={item=>item.id}
    renderItem={({item})=>(
        <View>
            <Text>{item.name}</Text>
        </View>
    )}
    >
    </FlatList>
    </KeyboardAvoidingView>
  )
}

export default WorkingApi

const styles = StyleSheet.create({
        container: {
        flex:4,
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
})