import { s } from "react-native-size-matters";
import { AppColors } from "./colors";
import { StyleSheet } from "react-native";

export const sharedPaddingHorizontal = s(12);

export const commonStyles = StyleSheet.create({
    shadow: {
        shadowColor: AppColors.black,
        shadowOffset: {
            // For iOS shadow
            width: 0,
            height: 4
        },
        shadowOpacity: .2,
        shadowRadius: 4,
        elevation: 4, // For Android shadow

    
    }
})