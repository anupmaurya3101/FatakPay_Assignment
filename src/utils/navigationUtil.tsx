import { CommonActions, createNavigationContainerRef } from "@react-navigation/native";

export const navigationRef = createNavigationContainerRef();

export const navigate = (routeName: string, params?: object) => {
    navigationRef.dispatch(CommonActions.navigate(routeName, params));
}

export const goBack = () => {
    navigationRef.dispatch(CommonActions.goBack());
}

export const resetAndNavigate = (routeName: string, params?: object) => {
    navigationRef.dispatch(
        CommonActions.reset({
            index: 0,
            routes: [{ name: routeName, params }]
        })
    )
}
