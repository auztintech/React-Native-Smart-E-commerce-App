import { View, StyleSheet } from "react-native"
import AppText from "../texts/AppText"
import { AppColors } from "../../styles/colors"
import { commonStyles } from "../../styles/sharedStyles"
import { s } from "react-native-size-matters"
import { orders } from "../../data/orders";
import { FC } from "react"

interface OrderItemsProps {
  totalPrice: number | string;
  sumPrice: number | string;
  date: string;
}

const OrderItems: FC<OrderItemsProps> = ({totalPrice, sumPrice, date }) => {
  return (
    <View style={styles.container}>
        <View style = {styles.item}>
            <View style={styles.orderDetailsText}>
                <AppText>Order Details:</AppText>
                <View style={styles.orderDetailsTextLine}>
                </View>

            </View>
            <View style={styles.ordertext}>
                <AppText style={{fontSize:s(14)}}>Total Price:</AppText>
                <AppText  style={{fontSize:s(14), color: AppColors.redColor}}>${totalPrice}</AppText>
            </View>
            <View style={styles.ordertext}>
                <AppText style={{fontSize:s(14)}}>Sum Price:</AppText>
                <AppText style={{fontSize:s(14), color: AppColors.redColor}}>${sumPrice}</AppText>

            </View>
            <View style={styles.ordertext}>
                <AppText style={{fontSize:s(14)}}>Date:</AppText>
                <AppText style={{fontSize:s(14), color: AppColors.redColor}}>{date}</AppText>
            </View>
            

        </View>
    </View>
    )
}

export default OrderItems

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
    },
    item: {
        width: "100%",  
        height: 100,
        backgroundColor: AppColors.white,
        borderWidth: 1,
        ...commonStyles.shadow,
        borderColor: AppColors.lightGray,
        marginVertical: 8,
        borderRadius: 8,
    },
    orderDetailsText: {
        padding: 8,
        
    },
    orderDetailsTextLine: {
        width: "100%",
        height: 2,
        backgroundColor: AppColors.medGray,
    },
    ordertext: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 8,
    }

})