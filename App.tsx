import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Timer } from './Components/timer';
import { useEffect, useState } from 'react';
import { Header } from './Components/header';
import { Alert } from 'react-native';
import { Vibration } from 'react-native';
import { useFonts } from 'expo-font';
import { Cinzel_400Regular } from '@expo-google-fonts/cinzel';

const colores = ['#f7dc6f', '#a2d9c3', '#d7dbe2', '#f5b7b1'];

export default function App() {
  const [time, setTime] = useState(25*60);
  const [currentTime, setCurrentTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isWorking, setIsWorking] = useState(false);
  const [minPersonalizado, setMinPersonalizado] = useState(0);
  const [fontsLoaded] = useFonts({Cinzel_400Regular});

  useEffect(() => {
    let intervalo: any = null;
    if (isActive) {
      intervalo = setInterval(() => {
        setTime(tiempo => {
          if (tiempo <= 1) {
            Alert.alert(isWorking ? '¡Hora de trabajar!' : '¡Tiempo de descanso!', '', [{text: 'OK'}]);
            Vibration.vibrate(1000);
            setIsActive(false);
            setIsWorking((prev) => !prev);
            switch (currentTime) {
              case 0:
                return 25*60
              case 1:
                return 5*60
              case 2:
                return 15*60
              case 3:
                return minPersonalizado * 60
              default:
                return 25*60
            }
          }
          return tiempo - 1;
        })
      }, 1000);
    } else {
      clearInterval(intervalo);
    }

    return () => {
      if (intervalo) {
        clearInterval(intervalo);
      }
    }
  }, [isActive, isWorking, currentTime, minPersonalizado]);

  return (
    <View style={[
      styles.container,
      {backgroundColor: colores[currentTime]}
      ]}>
      <Text style={styles.titulo}>Pomodoro</Text>

      <Header setTime={setTime} currentTime={currentTime} setCurrent={setCurrentTime} customTime={minPersonalizado || 0} setCustomTime={setMinPersonalizado} />

      <Timer time={time}/>

      <TouchableOpacity onPress={() => setIsActive(!isActive)} style={[styles.boton, {backgroundColor: isActive ? '#e74c3c' : '#2ecc71'}]}>
        <Text style={styles.textBoton}>{isActive ? 'STOP' : 'START'}</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tiempo: {
    fontSize: 60,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20
  },
  titulo: {
    fontSize: 40,
    fontFamily: 'Cinzel_400Regular',
    letterSpacing: 4,
    textAlign: 'center',
    width: '90%'
  },
  boton: {
    marginTop: 40,
    width: 180,
    height: 70,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(0,0,0,0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 8
  },
  textBoton: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold'
  }
});
