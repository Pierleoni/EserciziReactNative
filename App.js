// import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
// import HelloWorld from './EserciziReactSchools/HelloWorld';
// import CapturingTaps from './EserciziReactSchools/CapturingTaps';
// import CustomComponent, { CustomComponent2 } from './EserciziReactSchools/CustomComponent';
// import StateNProps from './EserciziReactSchools/StateNProps';
// import ScrollableContent from './EserciziReactSchools/ScrollableContent';
// import Form from './EserciziReactSchools/Form';
// import LongList from './EserciziReactSchools/LongList';
// import WorkingApi from './EserciziReactSchools/WorkingApi';
// import ButtonFunctionality from './EserciziMedium/ButtonFunctionality';
// import Counter from './EserciziMedium/Counter';
// import Form2 from './EserciziMedium/Form2';
// import ListUsers from './EserciziMedium/ListaDiUtenti/ListUsers';
import MainNavigator from './EserciziMedium/ListaDiUtenti/MainNavigator';
import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  return (
    <NavigationContainer style={styles.container}>
      {/* <HelloWorld/> */}
      {/* <CapturingTaps/> */}
      {/* <CustomComponent/> */}
      {/* <CustomComponent2/> */}
      {/* <StateNProps/> */}
      {/* <ScrollableContent/> */}
      {/* <Form/> */}
      {/* <LongList/> */}
      {/* <WorkingApi/> */}
      {/* <ButtonFunctionality/> */}
      {/* <Counter/> */}
      {/* <Form2/> */}
      <MainNavigator/>
      {/* <StatusBar style="auto" /> */}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },


});