import {StyleSheet} from 'react-native';
const mascara = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cx1:{
    width:200,
    height:200,
    borderWidth:2,
    borderColor:'#00f',
    alignSelf:'center'
},
cx2:{
  width:250,
  height:200,
  backgroundColor:'#0ff',
  marginLift:20,
  alignSelf:'center'
},
titulo:{
  fontSize:20,
  fontStyle:'italic',
  fontWeight:'rignt',
  color:'#00C',
}
});
export default mascara;
