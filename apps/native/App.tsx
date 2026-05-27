import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { linking } from "./src/navigation/linking";
import { RootWebViewScreen } from "./src/screens/root-webview-screen";
import { StackWebViewScreen } from "./src/screens/stack-webview-screen";

export type RootStackParamList = {
  RootWebView: { path?: string };
  StackWebView: { url: string; title?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer linking={linking}>
      <StatusBar style="dark" />
      <Stack.Navigator initialRouteName="RootWebView">
        <Stack.Screen
          component={RootWebViewScreen}
          name="RootWebView"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={StackWebViewScreen}
          name="StackWebView"
          options={({ route }) => ({
            title: route.params.title ?? "Web",
            presentation: "card",
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

