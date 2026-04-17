import { View, Text, StyleSheet } from "react-native"
import App from "../../../App"
import AppSafeView from "../../components/views/AppSafeView"
import HomeHeader from "../../components/headers/HomeHeader"
import ProfileSectionButton from "../../components/buttons/ProfileSectionButton"
import { sharedPaddingHorizontal } from "../../styles/sharedStyles"
import AppText from "../../components/texts/AppText"
import { s } from "react-native-size-matters"
import { useNavigation } from "@react-navigation/native"
import OrderItemsScreen from "../orders/OrderItemScreen"





const ProfileScreen = () => {
    const navigation = useNavigation()
    return (
        <AppSafeView>
            <HomeHeader />
            <AppText variant='bold' style={{ fontSize: s(18), marginTop: s(10) }}>Hello, AuztinTech</AppText>
            <View style={{ paddingHorizontal: sharedPaddingHorizontal }}>
                <ProfileSectionButton title="My Orders"  onPress={() => navigation.navigate("OrderItemsScreen")}/>
                <ProfileSectionButton title="Language" />
                <ProfileSectionButton title="Logout" />
            </View>
        </AppSafeView>
    )
}

export default ProfileScreen

const styles = StyleSheet.create({})