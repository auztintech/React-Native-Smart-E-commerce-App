import { View, Text, StyleSheet, FlatList } from "react-native";
import AppSafeView from "../../components/views/AppSafeView";
import HomeHeader from "../../components/headers/HomeHeader";
import EmptyCart from "./EmptyCart";
import CartItem from "../../components/cart/CartItem";
import TotalsView from "../../components/cart/TotalsView";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import AppButton from "../../components/buttons/AppButtons";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import {
  addItemToCart,
  removeItemFromCart,
} from "../../store/reducers/cartSlice";
import { removeProductFromCart } from "../../store/reducers/cartSlice";
import { taxes, shippingFee } from "../../constants/constants";

const CartScreen = () => {
  const navigation = useNavigation();
  const dispactch = useDispatch();
  const { items } = useSelector((state: RootState) => state.cartSlice);
  const totalProductsPriceSum = items.reduce((acc, item) => acc + item.sum, 0);
  const OrderTotal = totalProductsPriceSum + shippingFee + taxes;
  return (
    <AppSafeView>
      <HomeHeader />
      {items.length > 0 ? (
        <View style={{ paddingHorizontal: sharedPaddingHorizontal, flex: 1 }}>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              return (
                <CartItem
                  {...item}
                  price={item.sum}
                  onDecreasePress={() => dispactch(removeItemFromCart(item))}
                  onDeletePress={() => dispactch(removeProductFromCart(item))}
                  onIncreasePress={() => dispactch(addItemToCart(item))}
                />
              );
            }}
            showsVerticalScrollIndicator={false}
          />
          <TotalsView
            itemPrice={totalProductsPriceSum}
            OrderTotal={OrderTotal}
          />
          <AppButton
            title="Checkout"
            onPress={() => navigation.navigate("CheckoutScreen")}
          />
        </View>
      ) : (
        <EmptyCart />
      )}
    </AppSafeView>
  );
};

export default CartScreen;
