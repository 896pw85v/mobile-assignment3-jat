import { Stack } from "expo-router";
import AppProvider from "./AppProvider";
import ApplicationFormScreen from "./ApplicationFormScreen";
import Index from ".";

const RootLayout = () => {
  return (
    <AppProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Home' }} />
        <Stack.Screen name="ApplicationFormScreen" options={{ title: 'Form' }} />
      </Stack>
    </AppProvider>
  );
};

export default RootLayout;
