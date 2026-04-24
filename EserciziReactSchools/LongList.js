import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
const BASE_URL = "https://jsonplaceholder.typicode.com/users"

const LongList = () => {
    // Dichiaro e inizializzo variabile di stato come array
    const [users, setUsers] = useState([])
    // Dichiaro un effetto
    useEffect(()=>{
        // Dentro l'effetto dichiaro funzione asincrona
        const fetchUsers = async()=>{
            // Eseguo una fetch all'URL specificato sopra e la salvo in una variabile
            const response = await fetch(BASE_URL); 
            // Aspetto la risposta della fetch, la converto in un json e la salvo in una variabile
            const data = await response.json();
            // Aggiorno lo stato con la variabile data; adesso come valore corrente c'è l'oggetto json con gli utenti 
            setUsers(data);
        }
        // Invoco la funzione 
        fetchUsers();
    // Lascio il dependecy array vuoto cosicchè venga montanto solo al primo render del componente
    },[])
  return (
    // Restitusico una flatlist
    <FlatList 
    // Specifico gli elementi che la lista il componente FlatList passa a renderItem
    data={users}
    // Fornisco una chiave univoca a ogni elemento della lista(l'id degli users) e la converto in una stringa
    keyExtractor={(item)=>item.id.toString()}
    // Renderizzo gli elementi passati da data: 
    // Per ogni item di user 
    renderItem={({item})=>(
        // Restituisco il nome di ciascun user
        <View>
            <Text>{item.name}</Text>
        </View>
    )}
    >
    
    </FlatList>
  )
}

export default LongList