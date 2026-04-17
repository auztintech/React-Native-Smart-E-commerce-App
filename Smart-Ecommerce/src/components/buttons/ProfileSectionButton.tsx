import { TouchableOpacity, StyleSheet, View } from "react-native";
import AppText from "../texts/AppText";
import { AppColors } from "../../styles/colors";
import { vs } from "react-native-size-matters";
import App from "../../../App";
import { AppFonts } from "../../styles/fonts";
import { MaterialIcons } from "@expo/vector-icons";
import { FC } from "react";


interface IProfileSectionButton {
    title: string;
    onPress?: () => void;
}

const ProfileSectionButton: FC<IProfileSectionButton> = ({ onPress, title }) => {
    return (
        <TouchableOpacity onPress={onPress} style={styles.container}>
            <View style={styles.textContainer}>
            <AppText style={styles.textTitle}>{title}</AppText>
            </View>
            <View>
            <MaterialIcons name="arrow-forward-ios" size={vs(14)} color={AppColors.medGray} />
            </View>
        </TouchableOpacity>
    );
};

export default ProfileSectionButton;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        borderBottomColor: AppColors.lightGray,
        paddingBottom: vs(10),
        marginTop: vs(14),
        flexDirection: "row",
        borderWidth: 1,
        borderColor: "transparent",
    },
    textTitle: {
        fontSize: vs(16),
        fontFamily: AppFonts.Medium,
        color: AppColors.primary,
    },
    textContainer: {
        flex: 5,
        justifyContent: "flex-start",
        alignItems: "flex-start",
        marginHorizontal: vs(8),

    }
})
