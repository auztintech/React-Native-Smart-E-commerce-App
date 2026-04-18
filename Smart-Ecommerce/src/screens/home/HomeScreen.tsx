import { FlatList, StyleSheet } from "react-native"
import HomeHeader from "../../components/headers/HomeHeader"
import AppSafeView from "../../components/views/AppSafeView"
import ProductCard from "../../components/cards/ProductCard"
import { products } from "../../data/products"
import { vs, s } from "react-native-size-matters"
import { useDispatch } from "react-redux"
import { addIgnorePatterns } from "react-native/types_generated/Libraries/LogBox/Data/LogBoxData"
import { addItemToCart } from "../../store/reducers/cartSlice"





const HomeScreen = () => {
    const dispatch = useDispatch()
    return (
        <AppSafeView>
            <HomeHeader />
            <FlatList
                numColumns={2}
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <ProductCard
                        imageURL={item.imageURL}
                        title={item.title}
                        price={item.price}
                        onAddToCartPress={() => { dispatch(addItemToCart(item)) }}
                   
                    />
                )}
                columnWrapperStyle={{
                    justifyContent: "space-between",
                    marginBottom: vs(10),

                }}
                contentContainerStyle={{
                    paddingHorizontal: s(10),
                }}
            />
        </AppSafeView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({})