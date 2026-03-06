import { View, StyleSheet, TouchableOpacity, Text, TextInput } from "react-native";

interface Props {
    setTime: React.Dispatch<React.SetStateAction<number>>;
    currentTime: number;
    setCurrent: React.Dispatch<React.SetStateAction<number>>;
    customTime: number;
    setCustomTime: React.Dispatch<React.SetStateAction<number>>;
}

const opciones = ['Pomodoro', 'Descanso Corto', 'Descanso Largo', 'Personalizado'];

export const Header = ({setTime, currentTime, setCurrent, customTime, setCustomTime}: Props) => {

    function handlePress(index: number): void {
        if (index === opciones.length) {
            setCurrent(index);
        } else {
            const newTime = (index === 0 ? 25 : (index === 1 ? 5 : (index === 2 ? 15 : customTime || 0)));
            setCurrent(index);
            setTime(newTime * 60);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.contenedorBotones}>
                {
                    opciones.map((item, index) => (
                        <TouchableOpacity 
                            key = {index}
                            onPress={() => handlePress(index)}
                            style={[
                                styles.itemStyle,
                                currentTime === index && { backgroundColor: '#ffffff' },
                                currentTime !== index && { borderColor: 'transparent', opacity: 0.6 }
                            ]}
                        >
                            <Text style={{fontWeight: 'bold', textAlign: 'center'}}>{item}</Text>
                        </TouchableOpacity>
                    ))
                }
            </View>
            {currentTime === 3 && (
                <View style={styles.contenedorInput}>
                    <TextInput
                        style={styles.input}
                        onChangeText={(text) => {
                            const value = parseInt(text) || 0;
                            setCustomTime(value);
                            setTime(value * 60);
                            }}
                        value={customTime.toString()}
                    />
                </View>
            )}
            
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 10,
    marginVertical: 20
  },
  contenedorBotones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%'
  },
  itemStyle: {
    borderWidth: 3,
    padding: 5,
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 15,
    alignItems: 'center',
    borderColor: 'white',
    justifyContent: 'center',
    elevation: 10
  },
  input: {
    height: 40,
    //margin: 12,
    borderWidth: 2,
    padding: 10,
    borderRadius: 20,
    textAlign: 'center',
    backgroundColor: '#fff',
    width: 100
  },
  contenedorInput: {
    marginTop: 25
  }
});