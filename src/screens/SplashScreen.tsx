import { FC, useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";
import { Colors } from "../utils/constants/colors";
import { resetAndNavigate } from "../utils/navigationUtil";
import { LocalImages } from "../utils/constants/images";

const SplashScreen: FC<any> = () => {
    const fadeAnim = useRef<Animated.Value>(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true
        }).start(() => {
            resetAndNavigate('Home');
        })
    }, []);

    return (
        <View style={styles.container}>
            <Animated.View style={{ opacity: fadeAnim }}>
                <Image
                    source={LocalImages.ic_app_logo}
                    style={styles.appLogo}
                />
            </Animated.View>
            <View style={{
                position: "absolute",
                bottom: 30,
                width: '100%',
                alignItems: "center"
            }}>
                <Text style={{ color: Colors.shadow, fontSize: 12, fontWeight: '300', fontStyle: "italic" }}>Made with ❤️ By @Anup Maurya</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background
    },
    appLogo: {
        width: 200,
        height: 100,
        resizeMode: 'contain'
    }
});

export default SplashScreen;