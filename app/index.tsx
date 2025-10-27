import { useAuth } from "@/providors/authProvidors";
import { Redirect } from "expo-router";
import { ActivityIndicator } from "react-native";

const IndexPage = () => {
  const { session, loading } = useAuth();
  if (loading) {
    return <ActivityIndicator size={"large"} color={"tomato"} style={{ flex: 1, justifyContent: "center", alignItems: "center" }} />;
  }

  if (!session) {
    return <Redirect href={"/(Auth)/SignIn"} />;
  }
  return <Redirect href={"/(tabs)/menu"} />;
};

export default IndexPage;
