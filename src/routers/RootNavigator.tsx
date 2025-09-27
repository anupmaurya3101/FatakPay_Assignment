import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "react-native";
import { navigationRef } from "../utils/navigationUtil";
import SplashScreen from "../screens/SplashScreen";
import { Colors } from "../utils/constants/colors";
import HomeScreen from "../screens/HomeScreen";

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
    return (
        <NavigationContainer ref={navigationRef}>
            <StatusBar backgroundColor={Colors.primary} translucent />
            <Stack.Navigator
                initialRouteName="Splash"
                screenOptions={() => ({
                    headerShown: false,
                    animation: "ios_from_right",
                    orientation: 'portrait'
                })}
            >
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default RootNavigator;