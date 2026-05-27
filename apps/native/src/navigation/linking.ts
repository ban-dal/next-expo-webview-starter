import * as Linking from "expo-linking";
import type { LinkingOptions } from "@react-navigation/native";
import type { RootStackParamList } from "../../App";

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL("/"), "webviewstarter://"],
  config: {
    screens: {
      RootWebView: {
        path: "*path",
      },
      StackWebView: {
        path: "stack",
      },
    },
  },
};

