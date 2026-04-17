import { View, StyleSheet } from "react-native"
import AppText from "../texts/AppText"
import { s, vs } from "react-native-size-matters"
import { AppColors } from "../../styles/colors"
import { FC } from "react"
import { taxes, shippingFee } from "../../constants/constants"

interface ITotalsView {
    itemPrice: number,
    OrderTotal: number,
}

const TotalsView: FC<ITotalsView> = ({itemPrice, OrderTotal}) => {
    return (
        <View>
            <View style={styles.row}>
                <AppText style={styles.textTitle}>Item Price</AppText>
                <AppText style={styles.textPrice}>${itemPrice}</AppText>
            </View>
            <View style={styles.row}>
                <AppText style={styles.textTitle}>Taxes</AppText>
                <AppText style={styles.textPrice}>${taxes}</AppText>
            </View>
            <View style={styles.row}>
                <AppText style={styles.textTitle}>Shipping Fee</AppText>
                <AppText style={styles.textPrice}>${shippingFee}</AppText>    
            </View>
            <View style={styles.separator} />
            <View style={styles.row}>
                <AppText style={styles.textTitle}>Order Total</AppText>
                <AppText style={styles.textPrice}>${OrderTotal}</AppText>    
            </View>
        </View>
    )
}   

export default TotalsView

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: vs(10),
    },

    textTitle: {
        fontSize: s(16),
        flex: 1,
    },
    textPrice: {
        fontSize: s(16),
        color: AppColors.primary,
    },
    separator: {
        height: 1,
        width: "100%",
        backgroundColor: AppColors.blueGray,
        marginVertical: vs(5),
    }
})