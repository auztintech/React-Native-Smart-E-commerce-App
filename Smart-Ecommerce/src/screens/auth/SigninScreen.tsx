import { Image, Text, StyleSheet } from 'react-native'
import AppSafeView from '../../components/views/AppSafeView'
import { sharedPaddingHorizontal } from '../../styles/sharedStyles'
import { IMAGES } from '../../constants/images-paths'
import { s, vs } from 'react-native-size-matters'
import AppTextInput from '../../components/inputs/AppTextInput'
import { useState } from 'react'
import AppText from '../../components/texts/AppText'
import AppButton from '../../components/buttons/AppButtons'
import { AppColors } from '../../styles/colors'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import MainAppBottomTabs from '../../navigation/MainAppBottomTabs'

type RootStackParamList = {
    SignInScreen: undefined
    SignUpScreen: undefined
    MainAppBottomTabs: undefined
}

const SignInScreen = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigation = useNavigation<NavigationProp<RootStackParamList>>()
    return (
        <AppSafeView style={styles.container}>
            <Image source={IMAGES.appLogo} style={styles.logo} />
            <AppTextInput placeholder='Email' value={email} onChangeText={setEmail} />
            <AppTextInput placeholder='Password' value={password} onChangeText={setPassword} secureEntryText />
            <AppText style={styles.appName}>Smart E-Commerce</AppText>
            <AppButton title='Login' onPress = {() => navigation.navigate('MainAppBottomTabs')} />
            <AppButton title='Sign Up' style={styles.registerUpButton} textColor={AppColors.primary} 
            onPress={() => navigation.navigate('SignUpScreen')}
            />
        </AppSafeView>
    )
}

export default SignInScreen

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingHorizontal: sharedPaddingHorizontal,
    },
    logo: {
        width: s(150),
        height: s(150),
        marginBottom: vs(30),
    },
    appName: {
        fontSize: s(16),
        marginBottom: vs(15),
    },
    registerUpButton: {
        backgroundColor: AppColors.white,
        borderWidth: 1,
        marginTop: vs(15),
        borderColor: AppColors.primary,
    }

})