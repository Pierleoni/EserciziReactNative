import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
// Dicharo variabile per url 
const BASE_URL = "https://jsonplaceholder.typicode.com/users/"

// Dichiaro componente 
const ListUsers = () => {
  // Dichiaro variabile di stato e la inizializzo come array
  const [data, setData] = useState([]); 
  // Dichiaro effetto 
  useEffect(()=>{
    // Dichiaro funzione asincrona 
      const fetchData= async()=>{
        // Eseguo una fetch all'url specificato sopra; restituisce una promise e il flusso asincrono si interrompe finché non viene restituita la promise
        const response = await fetch(BASE_URL);

        // Eseguo la conversione del risultato della fetch in JSON; restituisce una promise e il flusso asincrono si interrompe qui finchè non viene restituita la promise 
        const getUsers = await response.json()
        // QUando il risultato della promise, storata in getUsers, viene restituita aggiorno la variabile di stato con la conversione della risposta della fetch in JSON
        setData(getUsers);
      }
      // Invoco la funzione asincrona 
      fetchData();
  // Lascio la dependecy array vuota, cossiché l'effetto viene eseguito solo al montaggio del componente
  },[])
  return (
    <View style = {styles.container}>
    {/* Uso componente FlatList */}
    <FlatList 
    // Tramite la prop data: 
    // Specifico gli elementi che FlatList passa alla funzione renderItem
    data={data}
    // Fornisco una chiave univoca per ogni elemento della lista
    
    keyExtractor={item=>item.id.toString()}
    // Renderizzo gli elementi figli della lista
    renderItem={({item})=>(
      // Tramite destrutturazione prendo in input gli item della lista
      // Per ogni elemento della lista restituisco elementi figli racchiusi un elemento View
      <View style = {styles.item}>
        {/* Per ciascun elemento renderizzo tre elementi figli per i campi nome, email e telefono */}
        <Text style = {styles.text} >Nome: {item.name}</Text>
        <Text style = {styles.text} >Email: {item.email}</Text>
        <Text style = {styles.text} >Numero di telefono: {item.phone}</Text>
        
      </View>
    )}
    // Questa prop definisce una riga di separazione per ogni elemento della lista 
    ItemSeparatorComponent={()=>( 
      //tramite callback restituisco una View con la prop style e come valore passo la proprietà separator di styles 
      <View style = {styles.separator} />
    )}
    >
    </FlatList>
    </View>
  )
}

export default ListUsers

const styles = StyleSheet.create({
  container: {
    flex: 8,
    
    
  },
  item: {
    padding: 12,

  },
  text: {
    fontSize: 14,
  },
  separator: {
    height: 1,
    backgroundColor: "#ccc",
    marginHorizontal: 12,
  },
})