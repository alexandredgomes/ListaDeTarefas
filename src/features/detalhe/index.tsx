import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Trash2 } from 'lucide-react-native';
import { Tarefa } from "@/components/cartaoTarefa/types";

interface DetalheTarefaProps {
  tarefa: Tarefa;
  onBack: () => void;
  onToggleComplete?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function DetalheTarefa({
  tarefa,
  onBack,
  onToggleComplete,
  onDelete,
}: DetalheTarefaProps) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Cabeçalho */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconButton} onPress={onBack} accessibilityRole="button" accessibilityLabel="Voltar">
            <ChevronLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detalhe da tarefa</Text>
          <View style={styles.iconButton} />
        </View>

        {/* Cartão Principal: Informação da Tarefa */}
        <View style={styles.card}>
          <View style={styles.tagsContainer}>
            <View style={tarefa.concluida ? styles.tagGreen : styles.tagBlue}>
              <Text style={tarefa.concluida ? styles.tagTextGreen : styles.tagTextBlue}>
                {tarefa.concluida ? "Concluída" : "Pendente"}
              </Text>
            </View>
          </View>

          <Text style={styles.taskTitle}>{tarefa.titulo}</Text>
        </View>

        {/* Cartão Secundário: Estado */}
        <View style={styles.card}>
          <Text style={styles.descriptionTitle}>Estado da tarefa</Text>
          <Text style={styles.descriptionText}>
            {tarefa.concluida
              ? "Esta tarefa já está concluída."
              : "Esta tarefa está pendente."}
          </Text>
        </View>

      </ScrollView>

      {/* Barra de Ações Fixa no Fundo */}
      {(onDelete || onToggleComplete) && (
        <View style={styles.bottomBar}>
          {onDelete && (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => onDelete(tarefa.id)}
              accessibilityRole="button"
              accessibilityLabel="Excluir tarefa"
            >
              <Trash2 size={24} color="#EF4444" />
            </TouchableOpacity>
          )}
          {onToggleComplete && (
            <TouchableOpacity
              style={styles.completeButton}
              onPress={() => onToggleComplete(tarefa.id)}
              accessibilityRole="button"
            >
              <Text style={styles.completeButtonText}>
                {tarefa.concluida
                  ? "Marcar como pendente"
                  : "Marcar como concluída"}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5F7',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100, // Dá espaço para a barra de ações no fundo
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  iconButton: {
    width: 44,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    // Sombras para iOS e Android
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tagBlue: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagTextBlue: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: '600',
  },
  tagGreen: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagTextGreen: {
    color: '#047857',
    fontSize: 12,
    fontWeight: '600',
  },
  taskTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
    lineHeight: 30,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  descriptionText: {
    color: '#6B7280',
    fontSize: 14,
    lineHeight: 22,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 32, 
    backgroundColor: '#F4F5F7',
    gap: 12,
  },
  deleteButton: {
    width: 56,
    height: 56,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  completeButton: {
    flex: 1,
    backgroundColor: '#295BED',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});