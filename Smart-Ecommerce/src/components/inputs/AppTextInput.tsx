import React from "react";
import { TextInput, StyleSheet, StyleProp, TextStyle, KeyboardTypeOptions } from "react-native";
import { s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";

type AppTextInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  secureEntryText?: boolean;
  keyboardType?: "default" | "numeric" | "email-address" | "phone-pad";
  style?: StyleProp<TextStyle>;
  placeholder?: string;
};

const AppTextInput: React.FC<AppTextInputProps> = ({
  value,
  onChangeText,
  placeholder,
  secureEntryText = false,
  keyboardType = "default",
  style,

}) => {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      secureTextEntry={secureEntryText}
      keyboardType={keyboardType}
      style={[styles.input, style]}
    />
  );
};

export default AppTextInput;

const styles = StyleSheet.create({
  input: {
    height: vs(40),
    borderRadius: s(25),
    borderWidth: 1,
    borderColor: AppColors.borderColor,
    paddingHorizontal: s(15),
    fontSize: s(16),
    backgroundColor: AppColors.white,
    width: "100%",
    marginBottom: vs(10),
  },
});