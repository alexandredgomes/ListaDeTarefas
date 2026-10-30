import { Checkbox } from "expo-checkbox";
import { Text, TouchableOpacity, View } from "react-native";
import { Tarefa } from "./types";

interface CartaoTarefaProps {
  tarefa: Tarefa;
  onClick?: (id: string) => void;
  onToggle?: (id: string) => void;
}

const CartaoTarefa = ({ tarefa, onClick, onToggle }: CartaoTarefaProps) => {
  return (
    <View
      style={{
        padding: 20,
        borderRadius: 8,
        marginVertical: 3,
        borderWidth: 1.5,
        borderColor: "#fff",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          borderColor: "#fff",
          borderRadius: 8,
        }}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          style={{ flex: 1 }}
          onPress={() => onClick?.(tarefa.id)}
          disabled={!onClick}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 16,
              fontFamily: "Arial",
              fontWeight: "500",
            }}
          >
            {tarefa.titulo}
          </Text>
        </TouchableOpacity>
        <Checkbox
          value={tarefa.concluida}
          onValueChange={onToggle ? () => onToggle(tarefa.id) : undefined}
        />
      </View>
    </View>
  );
};

export default CartaoTarefa;
