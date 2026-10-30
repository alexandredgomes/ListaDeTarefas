import DetalheScreen from "@/features/detalhe";
import FormularioScreen from "@/features/formulario";
import HomeScreen from "@/features/home";
import TarefasScreen from "@/features/tarefas";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const DetalheNavigationScreen = ({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, "Detalhe">) => (
  <DetalheScreen tarefa={route.params.tarefa} onBack={navigation.goBack} />
);

const Nav = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Formulario"
        component={FormularioScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Tarefas"
        options={{ headerShown: false }}
        component={TarefasScreen}
      />
      <Stack.Screen
        name="Detalhe"
        options={{ headerShown: false }}
        component={DetalheNavigationScreen}
      />
    </Stack.Navigator>
  );
};

export default Nav;