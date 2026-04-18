import { View, Text, StyleSheet, FlatList } from "react-native"
import AppSafeView from "../../components/views/AppSafeView"
import HomeHeader from "../../components/headers/HomeHeader"
import EmptyCart from "./EmptyCart"
import CartItem from "../../components/cart/CartItem"
import TotalsView from "../../components/cart/TotalsView"
import { products } from "../../data/products"
import { sharedPaddingHorizontal } from "../../styles/sharedStyles"
import App from "../../../App"
import AppButton from "../../components/buttons/AppButtons"
import { useNavigation } from "@react-navigation/native"
import { useSelector } from "react-redux"
import { RootState } from "../../store/store"

 
const CartScreen = () => {
    const navigation = useNavigation()
    const { items } = useSelector((state: RootState) => state.cartSlice)
    return (
        <AppSafeView >
            <HomeHeader />
            <View style={{paddingHorizontal: sharedPaddingHorizontal, flex: 1}}>

            
            <FlatList 
             data={items}
             keyExtractor={(item) => item.id.toString()}
             renderItem={({item}) => {
                return <CartItem {...item}/>
             }}
             showsVerticalScrollIndicator={false}
            />
            <TotalsView itemPrice={2000} OrderTotal={2300}/>
            <AppButton title="Checkout" onPress={() => navigation.navigate("CheckoutScreen")} />
            </View>
        </AppSafeView>
    )
}

export default CartScreen

 