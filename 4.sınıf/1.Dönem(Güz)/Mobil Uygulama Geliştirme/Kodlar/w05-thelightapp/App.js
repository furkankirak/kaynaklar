import {useState} from 'react';
import {StyleSheet, View, Switch} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {FontAwesome5} from '@expo/vector-icons';

export default function TheLightApp() {

  //let isEnabled = false;
  const [isEnabled, setIsEnabled] = useState(false); 

  const toggleSwitch = () => {
    //isEnabled = !isEnabled;
    setIsEnabled(!isEnabled);
    console.log('isEnabled: ', isEnabled);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
  //    <View style={styles.container}>
        <FontAwesome5
          name="lightbulb"
          style={styles.icon}
          //color="#555"
          color = { isEnabled ? 'yellow' : '#555' }
        />
        <Switch
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
    //  </View>
      </SafeAreaView>
    </SafeAreaProvider>

  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'red',
    justifyContent:'center',
    alignItems:'center'
  },
  icon:{fontSize:250, marginBottom:40},
});