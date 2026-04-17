import { FlatList, StyleSheet, View } from "react-native"
import AppText from "../../components/texts/AppText"
import { s, vs } from "react-native-size-matters"
import { AppColors } from "../../styles/colors"
import { AppFonts } from "../../styles/fonts"
import AppButton from "../../components/buttons/AppButtons"
import { useNavigation } from "@react-navigation/core"
import { MaterialCommunityIcons } from "@expo/vector-icons"

const EmptyCart = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.container}>
            <MaterialCommunityIcons name="shopping" 
            size={s(100)} color={AppColors.primary}
            style={styles.icon} />
            <AppText style={styles.title}>Your cart is empty</AppText>
            <AppText style={styles.subText}>Browse our products to add items to your cart.</AppText>
            <AppButton title="Start Shopping" style={styles.button}  onPress = {() => navigation.navigate("Home")}  />
        </View>
    )
}

export default EmptyCart

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: s(20),
    },
    title: {
        fontSize: s(20),
        fontFamily: AppFonts.Bold,
        color: AppColors.primary,
        marginBottom: s(10),
    },
    subText: {
        fontSize: s(16),
        fontFamily: AppFonts.Medium,
        color: AppColors.medGray,
        textAlign: "center",
        marginBottom: vs(20),

    },
    button: {
        width: "80%",
    },
    icon: {
        marginBottom: vs(20),
        opacity: .9,
    }
})