import { Text, TouchableOpacity } from "react-native";

export default function MyButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={{
      backgroundColor: '#5F54E6',
      height: 50,
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 10,
      marginTop: 10
    }} onPress={onPress}>
      <Text style={{ color: 'white', fontSize: 16 }}>{title}</Text>
    </TouchableOpacity>
  )
}