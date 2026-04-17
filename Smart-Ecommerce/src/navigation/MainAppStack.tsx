import { createStackNavigator } from "@react-navigation/stack"
import AuthStack from "./AuthStack"
import MainAppBottomTabs from "./MainAppBottomTabs"
import CheckoutScreen from "../screens/cart/CheckoutScreen"
import OrderItemsScreen from "../screens/orders/OrderItemScreen"

const Stack = createStackNavigator()

export default function MainAppStack() {
    return (
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name="AuthStack" component={AuthStack} />
            <Stack.Screen name="MainAppBottomTabs" component={MainAppBottomTabs} />
            <Stack.Screen name="CheckoutScreen" options={{headerShown: true}} component={CheckoutScreen} />
            <Stack.Screen name="OrderItemsScreen" options={{headerShown: true}} component={OrderItemsScreen} />
        </Stack.Navigator>
    )
}