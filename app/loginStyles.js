import { StyleSheet, Dimensions } from "react-native";

const width = Dimensions.get("screen").width; 
const height = Dimensions.get("screen").height;

export default StyleSheet.create({
// FORMATAÇÃO  DO BLOCO QUE CONTEM TODA A TELA
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    alignContent: 'center',
    //justifyContent: 'center',
  },
//formatação do bloco que contem os textbox e labels
  ViewLogin:{
    display: 'flex',
    width: width,
    height: height * 0.14,
    flexDirection: 'column',
    alignContent: 'center',
    alignItems:'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  ViewInstruction:{
    display: 'flex',
    width: width * 0.7,
    height: height * 0.2,
    flexDirection: 'column',
    backgroundColor: '#112D4E',
    justifyContent:'space-around',
    borderRadius:50,
    alignItems:  'center',
  },
  textinstruction:{
    width: width * 0.44,
    height: height * 0.16,
    color:'#fff',
    fontSize: 30,
    textAlign: 'center', 
    //backgroundColor: '#a9c6e7',
  },


  //FORMATAÇÃO DO CADASTRO
  /* ViewLogin:{
    width:width * 0.7,
    height: height * 0.055,
    backgroundColor: "#fff",
    flexDirection:'row',
    justifyContent: 'center',
    alignItems: 'center', 
  },*/
  ViewSingin:{
  width:width * 0.7,
    height: height * 0.055,
    backgroundColor: "#fff",
    flexDirection:'row',
    justifyContent: 'center',
    alignItems: 'center', 
  },
  LoginText:{
    height: height * 0.035,
    fontSize: 15,
    color: "#000",
    fontFamily: "Strait" ,
    textAlign: 'justify',
    backgroundColor: "#fff",
  },
  PressableLogin:{
    height: height * 0.035,
    width: width * 0.22,
    backgroundColor: "#fff",
    justifyContent: 'center',
    alignItems: 'center', 
  },
  PressLoginText:{
    height: height * 0.03,
    width: width * 0.2,
    fontSize: 15,
    color: "#3F72AF",
    fontFamily: "Strait" ,
    textAlign: 'justify',
    backgroundColor: "#fff",
  },
});