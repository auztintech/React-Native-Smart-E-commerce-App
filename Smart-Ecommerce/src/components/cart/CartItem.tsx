import { View, StyleSheet, Image, Pressable } from "react-native"
import { s, vs } from "react-native-size-matters"
import AppText from "../texts/AppText"
import App from "../../../App"
import { AppColors } from "../../styles/colors"
import { AppFonts } from "../../styles/fonts"
import { AntDesign, FontAwesome } from "@expo/vector-icons"
import { FC } from "react"

const tempItem= {
    id: 1,
    price: 1199,
    title: "iPhone 16 Pro Max",
    imageURL:
      "https://2b.com.eg/media/catalog/product/cache/661473ab953cdcdf4c3b607144109b90/m/a/ma658.jpg",
}



interface ICartItem {
    title: string,
    price: number,
    imageURL: string,
    quantity: number,
    onDeletePress: () => void,
    onIncreasePress: () => void,
    onDecreasePress: () => void,
}
const CartItem : FC<ICartItem> = ({
    title,
    price,
    imageURL,
    quantity,
    onDeletePress,
    onIncreasePress,
    onDecreasePress,
}) => {
    return (
        <View style={styles.container}>
           {/* Image container */}
           <View style={styles.imageContainer}>
                <Image
                    source={{uri: imageURL}}
                    style={styles.image}
                />
           </View>
           {/* Details container */}
           <View style={styles.detailsContainer}>
            <AppText style={styles.textTitle}>{title}</AppText>
            <AppText style={styles.textPrice}>{price}</AppText>
            <View style={styles.quantityContainer}>
                <Pressable onPress={onDecreasePress} style={styles.iconButton}>
                <FontAwesome name="minus" size={s(10)} color={AppColors.primary} />
                </Pressable>
                <AppText style={styles.textQuantity}>{quantity}</AppText>
                <Pressable onPress={onIncreasePress} style={styles.iconButton}>
                <FontAwesome name="plus" size={s(10)} color={AppColors.primary} />
                </Pressable>
            </View>
           </View>
           {/* Delete button */}
           <View style={styles.deleteContainer}>
            <Pressable onPress={onDeletePress} style={styles.deleteButton}> 
            <AntDesign name="delete" size={s(14)} color={AppColors.redColor} />
            <AppText style={styles.deleteText}>Delete</AppText>
            </Pressable>
           </View>
        </View>
    )
}
export default CartItem
  
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        width: "100%",
        borderBottomWidth: 1,
        paddingBottom: vs(4),
        borderColor: AppColors.blueGray,
    },
  
    imageContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    detailsContainer: {
        flex: 3.5,
       
    },
    deleteContainer: {
        flex: 1,
        justifyContent: "flex-end",
        paddingEnd: s(12),
    },
    image: {
        height: s(80),
        width: s(80),
        borderRadius: s(5),
    },
    textTitle: {
        fontSize: s(14),
        color: AppColors.primary,
        fontFamily: AppFonts.Medium,
        marginTop: vs(5),
    },
    textPrice: {
        fontSize: s(16),
        color: AppColors.primary,
        fontFamily: AppFonts.Bold,
        marginVertical : vs(5),
    },
    deleteText: {
        marginLeft: 7,
        fontFamily: AppFonts.Medium,
        color: AppColors.medGray,
        fontSize: s(12),
        marginTop: vs(3),
    },
    deleteButton: {
        flexDirection: "row",
        alignItems: "center",
        
    },
    quantityContainer: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        paddingHorizontal: s(5),
        borderRadius: s(30),
        borderWidth: s(1),
        borderColor: AppColors.blueGray,
        width: s(80),
        paddingVertical: vs(5),
    },
    iconButton: {
        justifyContent: "center",
        alignItems: "center",
        color: AppColors.lightGray,
        width: s(20),
        height: s(20),
        borderRadius: s(10),
        backgroundColor: AppColors.lightGray,

    },
    textQuantity: {
        flex: 1,
        textAlign: "center", 
        color: AppColors.primary,
    }

})