import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import ListUsers from './ListUsers';
import AddUser from './AddUser';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Stack = createNativeStackNavigator(); 
const Tab = createBottomTabNavigator();

const MainNavigator = () => {
  return (
    
        <Tab.Navigator initialRouteName='Home'>

        <Tab.Screen 
        name='Home'
        component={ListUsers}
        options={{tabBarLabel: 'Home'}}
        />
        <Tab.Screen 
        name = 'Aggiungi Utente'
        component={AddUser}
        options={{tabBarLabel: 'Aggiungi Utente'}}
        
        />
        
        </Tab.Navigator>
    
  )
}

export default MainNavigator

const styles = StyleSheet.create({})