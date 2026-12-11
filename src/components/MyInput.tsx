import { Text, TextInput, View } from "react-native";

interface MyInputProps {
  title: string;
  placeholder: string;
  isPassword?: boolean;
}

export default function MyInput({ title, placeholder, isPassword }: MyInputProps) {
  return (
    <View>
      <Text style={{ fontSize: 16, fontWeight: 'medium', color: '#5F54E6', marginLeft: 10, marginBottom: 5 }}>{title}</Text>
      <TextInput
        secureTextEntry={isPassword}
        placeholder={placeholder}
        placeholderTextColor="grey"
        style={{
          height: 50,
          borderColor: '#D9D9D9',
          borderWidth: 1,
          borderRadius: 500,
          paddingLeft: 20,
          marginHorizontal: 10,
          marginBottom: 15,
          backgroundColor: 'white',
          color: 'black'
        }}
      />
    </View>
  );
}