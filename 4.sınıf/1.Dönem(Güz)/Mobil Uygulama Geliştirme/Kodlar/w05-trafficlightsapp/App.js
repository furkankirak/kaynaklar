import {useState} from 'react';
import { StyleSheet, Text, View, TouchableHighlight } from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

export default function TrafficLightsApp () {
  const [color, setColor] = useState('');
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.trafficLightBox}>

        
          <View
                style={[
                  styles.lightCircle,
                  {backgroundColor: color === 'red'? '#ce0100':'#444'}
                ]}   
          />
          <View
                style={[
                  styles.lightCircle,
                  {backgroundColor: color === 'yellow'? '#ffd300':'#444'}
                ]}   
          />
          <View
                style={[
                  styles.lightCircle,
                  {backgroundColor: color === 'green'? '#54a111':'#444'}
                ]}   
          />                    
        </View>
        
        <View style={styles.buttonGroup}>
          <TouchableHighlight
            style={[
              styles.button,
              {backgroundColor:'#ce0100'}
            ]}
            underlayColor="#9b0100"
            onPress={ () => setColor('red') }
          >
          <Text style={styles.buttonText}>Red</Text>
          </TouchableHighlight>
          <TouchableHighlight
            style={[
              styles.button,
              {backgroundColor:'#ffd300'}
            ]}
            underlayColor="#cca000"
            onPress={ () => setColor('yellow') }
          >
          <Text style={styles.buttonText}>Yellow</Text>
          </TouchableHighlight>
          <TouchableHighlight
            style={[
              styles.button,
              {backgroundColor:'#54a111'}
            ]}
            underlayColor="#3c730c"
            onPress={ () => setColor('green') }
          >
          <Text style={styles.buttonText}>Green</Text>
          </TouchableHighlight>                    
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'black',
    justifyContent:'space-evenly',
    alignItems:'center'
  },
  trafficLightBox:{
    backgroundColor:'#222',
    width:100,
    borderRadius:10,
    padding:15,
    alignItems:'center',
  },

  lightCircle:{
    width:80,
    height:80,
    borderRadius:40,
    marginVertical:10,
    backgroundColor:'#444',
    borderWidth:2,
    borderColor:'#111',
  },
  buttonGroup:{
    flexDirection:'row',
    justifyContent:'space-evenly',
    width:'100%',
  },
  button:{
    width:80,
    paddingVertical:8,
    borderRadius:4,
    justifyContent:'center',
    alignItems:'center'
  },
  buttonText:{color:'#fff'},

});















