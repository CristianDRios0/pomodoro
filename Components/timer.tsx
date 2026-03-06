import { useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { useFonts } from 'expo-font';
import { Orbitron_700Bold } from '@expo-google-fonts/orbitron';

interface Props {
    time: number;
};

export const Timer = ({time}: Props) => {
    const formatoTiempo = `${Math.floor(time / 60).toString().padStart(2, '0')}:${(time % 60).toString().padStart(2, '0')}`;
    const [fontsLoaded] = useFonts({Orbitron_700Bold});
    return (
        <View style={styles.container}>
            <Text style={styles.timeStyles}>
                {formatoTiempo}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginBottom: 20,
    borderRadius: 100,
    borderWidth: 4,
    width: 280
  },
  timeStyles: {
    fontSize: 40,
    color: '#333',
    textAlign: 'center',
    fontFamily: 'Orbitron_700Bold',
    letterSpacing: 6,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 3,
  }
});