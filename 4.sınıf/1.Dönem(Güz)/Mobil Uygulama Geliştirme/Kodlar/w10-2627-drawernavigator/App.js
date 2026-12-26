import {View, Text, Button} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Ionicons} from '@expo/vector-icons';

const Drawer = createDrawerNavigator();

function HomeScreen({navigation}) {
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text>Home Screen</Text>
      <Button title="Open Drawer" onPress={()=>navigation.openDrawer()} />
    </View>
  );
}

function SettingsScreen({navigation}) {
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text>Settings Screen</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions = {({route}) => ({
          drawerIcon: ({color, size}) => {
            let iconName;

            if(route.name === 'Home') {
              iconName = 'home-outline';
            } else if (route.name === 'Settings') {
              iconName = 'settings-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          drawerActiveTintColor: '#007aff',
          drawerInactiveTintColor:'gray',
        })}  
      >

        <Drawer.Screen name="Home" component={HomeScreen} />
        <Drawer.Screen name="Settings" component={SettingsScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}












