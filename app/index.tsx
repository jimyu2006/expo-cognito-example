import { Button, Text, View } from "react-native";
import { useAuth } from "./oauth/useAuth";

export default function Index() {
  const { isAuthenticated, refreshAccessToken, login } = useAuth();
  if (isAuthenticated) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Welcome to the app!</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Cognito OAuth Demo</Text>

      <Button title="Login with Google" onPress={login} />

      <Button title="Refresh Access Token" onPress={refreshAccessToken} />
    </View>
  );
}
