import { FC, ReactNode } from "react";
import { Platform, View } from "react-native";
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../utils/constants/colors";

interface ParentViewProps {
    children: ReactNode
}

const ParentView: FC<ParentViewProps> = (props) => {
    const { children } = props;

    const insets = useSafeAreaInsets();
    return (
        <SafeAreaProvider>
            <View style={{ paddingTop: Platform.OS === 'ios' ? insets.top : 0, backgroundColor: Colors.primary }} />
            <View style={{
                flex: 1,
                backgroundColor: Colors.background
            }}>
                {children}
            </View>
        </SafeAreaProvider>
    )
}

export default ParentView