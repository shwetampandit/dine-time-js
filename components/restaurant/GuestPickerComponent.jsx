import { Text, TouchableOpacity, View } from "react-native";

const GuestPickerComponent = ({ selectedNumber, setSelectedNumber }) => {
  const decrement = () => {
    if (selectedNumber > 1) setSelectedNumber(selectedNumber - 1);
  };
  const increment = () => {
    if (selectedNumber < 12) setSelectedNumber(selectedNumber + 1);
  };
  return (
    <View style={{ 
      flexDirection: 'row', 
      alignItems: 'center', 
      borderRadius: 8,
      color: 'white',
      fontSize: 16
    }}>
      <TouchableOpacity onPress={decrement} style={{ borderRadius: 4 }}>
        <Text style={{
          color: 'white',
          fontSize: 16,
          borderWidth: 1,
          borderColor: '#f49b33',
          borderTopLeftRadius: 8,
          borderBottomLeftRadius: 8,
          paddingHorizontal: 8,
          paddingVertical: 2
        }}>
          -
        </Text>
      </TouchableOpacity>
      <Text style={{
        paddingHorizontal: 12,
        paddingVertical: 8,
        color: 'white',
        backgroundColor: '#474747',
        borderWidth: 1,
        borderColor: '#474747',
        fontSize: 16
      }}>
        {selectedNumber}
      </Text>
      <TouchableOpacity onPress={increment} style={{ borderRadius: 4 }}>
        <Text style={{
          color: 'white',
          fontSize: 16,
          borderWidth: 1,
          borderColor: '#f49b33',
          borderTopRightRadius: 8,
          borderBottomRightRadius: 8,
          paddingHorizontal: 8,
          paddingVertical: 2
        }}>
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default GuestPickerComponent;