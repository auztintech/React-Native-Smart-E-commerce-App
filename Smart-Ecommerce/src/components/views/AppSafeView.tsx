import { View, StyleSheet, Platform, StatusBar , ViewStyle} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context";
import { AppColors } from "../../styles/colors";
import React, {FC, ReactNode} from "react";
import { IS_Android } from "../../constants/constants";

interface AppSafeProps{
    children: ReactNode,
    style ?: ViewStyle
}

const AppSafeView : FC<AppSafeProps> = ({children, style}) =>{
    return(
        <SafeAreaView style = {styles.safeArea}>
            <View style= {[styles.container, style]}>{children}</View>
        </SafeAreaView>
    )
}

export default AppSafeView;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AppColors.white,
        paddingTop: IS_Android ? StatusBar.currentHeight || 0 : 0


    },
    container: {
        flex: 1,
    }
})