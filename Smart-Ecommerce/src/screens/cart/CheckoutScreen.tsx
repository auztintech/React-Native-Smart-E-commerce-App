import { View, StyleSheet} from "react-native"
import AppText from "../../components/texts/AppText"
import AppSafeView from "../../components/views/AppSafeView"
import { commonStyles, sharedPaddingHorizontal } from "../../styles/sharedStyles"
import { AppColors } from "../../styles/colors"
import { s, vs } from "react-native-size-matters"
import AppTextInput from "../../components/inputs/AppTextInput"
import AppButton from "../../components/buttons/AppButtons"


const CheckoutScreen = () => {
    return (
        <AppSafeView> 
            <View style={{paddingHorizontal: sharedPaddingHorizontal}}>
            <View style={styles.inputContainer}>
                <AppTextInput placeholder="Full Name" />
                <AppTextInput placeholder="Phone Number" />
                <AppTextInput placeholder="Detailed Address" />
            </View>
            </View>
            <View style={styles.bottomButtonContainer}>
                <AppButton title="Confirm" />
            </View>
        </AppSafeView>
    )
}

export default CheckoutScreen

const styles = StyleSheet.create({
    inputContainer: {
        ...commonStyles.shadow,
        padding: s(8),
        borderRadius: s(8),
        backgroundColor: AppColors.white,
        marginTop: vs(15),
    },
    bottomButtonContainer : {
        paddingHorizontal: sharedPaddingHorizontal,
        position: "absolute",
        width: "100%",
        bottom: 0,
        borderTopWidth: 1,
        borderColor: AppColors.lightGray,
        paddingTop: vs(10),

    }
})