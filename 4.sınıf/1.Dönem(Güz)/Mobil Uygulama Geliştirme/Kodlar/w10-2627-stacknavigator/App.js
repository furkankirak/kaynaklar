import React from 'react';
import { Text, View, Button } from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return(
    <View style={{ flex:1, alignItems:'center',justifyContent:'center'}}>
      <Text>Ana Sayfa</Text>
      { /* navigation.navigate Belirtilen isimdeki sayfaya/ekrana git */ }
      <Button
        title="Detaylara Git"
        onPress={() => navigation.navigate('Details')}
      />
    </View>
  );
}

function DetailsScreen({navigation}) {
  return (
    <View style={{flex:1,alignItems:'center',justifyContent:'center'}}>
      <Text></Text>
      <Button title="Geri Dön" onPress={() => navigation.goBack()}/>
    </View>
  );
}

export default function App() {
  return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">

          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Giriş'}} />
          <Stack.Screen name="Details" component={DetailsScreen} />
        
        </Stack.Navigator>
      </NavigationContainer>
  );
}













