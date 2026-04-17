
import { View, Text, StyleSheet, Image } from "react-native"
import { IMAGES } from '../../constants/images-paths'
import React from "react"
import { AppColors } from "../../styles/colors"
import { vs, s } from "react-native-size-matters"



const HomeHeader = () => {
    return (
        <View style={styles.container}>
           <Image source={IMAGES.appLogo} style={styles.logo} />
        </View>
     )   
}

export default HomeHeader

const styles = StyleSheet.create({
    container: {
        paddingBottom: vs(10),
        backgroundColor: AppColors.primary,
        alignItems: 'center',
        justifyContent: 'center'

    },
    logo: {
        width: s(40),
        height: vs(40),
        tintColor: AppColors.white
    }

})