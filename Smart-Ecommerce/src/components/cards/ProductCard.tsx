import { View, Image, Text, StyleSheet, TouchableOpacity } from "react-native"
import { s, vs } from "react-native-size-matters"
import { AppColors } from "../../styles/colors"
import AppText from "../texts/AppText"
import { Ionicons } from "@expo/vector-icons"

import { AppFonts } from "../../styles/fonts"
import { commonStyles } from "../../styles/sharedStyles"


interface ProductCardProps {
    onAddToCartPress: () => void;
    imageURL: string;
    title: string;
    price: number;
}
const ProductCard = ({ onAddToCartPress, imageURL, title, price }: ProductCardProps) => {
    return (
        <View style={styles.container}>
            {/* Add to Cart Button */}
            <TouchableOpacity style={styles.addToCartButton} onPress={onAddToCartPress}>
                <Ionicons name="cart" size={s(15)} color={AppColors.white} />
            </TouchableOpacity>
            {/* Image Container */}
            <View style={styles.imageContainer}>
                <Image style={styles.image} source={{ uri: imageURL }} />
            </View>
            {/* Product Details */}
            <View style={styles.detailsContainer}>
                <AppText style={styles.titleText}>{title}</AppText>
                <AppText style={styles.productPrice}>{price} $</AppText>
            </View>
        </View>
    )
}

export default ProductCard

const styles = StyleSheet.create({
    container: {
        width: s(150),
        height: vs(190),
        backgroundColor: AppColors.white,
        borderRadius: s(10),
        ...commonStyles.shadow
    },
    imageContainer: {
        overflow: "hidden",
        borderTopLeftRadius: s(10),
        borderTopRightRadius: s(10),
        height: vs(130),
        width: "100%",
    },
    image: {
        width: "100%",
        height: "100%",
        resizeMode: "contain"
    },
    detailsContainer: {
        flex: 1,
        paddingTop: s(8),
        paddingBottom: vs(15),
        paddingHorizontal: s(10),
    },
    titleText: {
        fontSize: s(14),
        fontFamily: AppFonts.Medium,
        color: AppColors.primary,
    },
    productPrice: {
        fontSize: s(14),
        fontFamily: AppFonts.Bold,
        color: AppColors.primary,
        marginTop: vs(7),
    },
    addToCartButton: {
        height: s(28),
        width: s(28),
        position: "absolute",
        top: s(5),
        left: 5,
        borderRadius: s(14),
        backgroundColor: AppColors.primary,
        zIndex: 1,
        justifyContent: "center",
        alignItems: "center",
    }

})