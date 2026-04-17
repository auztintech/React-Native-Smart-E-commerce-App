import { View } from "react-native";
import OrderItems from "../../components/orders/OrderItems";
import { FlatList } from "react-native-gesture-handler";
import { orders } from "../../data/orders";



const OrderItemsScreen = () => {

    return (
        <View>

            <FlatList 
              data={orders}
              renderItem={({ item }) => <OrderItems 
                totalPrice={item.totalPrice}
                sumPrice={item.sumPrice}
                date={item.date}
              />}
              keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}

            />

        </View>    

    )
}

export default OrderItemsScreen