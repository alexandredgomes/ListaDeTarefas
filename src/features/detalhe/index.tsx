import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView 
} from 'react-native';
import { ChevronLeft, Pencil, Calendar, Tag, Trash2 } from 'lucide-react-native';

export default function DetalheTarefa() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Cabeçalho */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconButton}>
            <ChevronLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detalhe da tarefa</Text>
          <TouchableOpacity style={styles.iconButton}>
            <Pencil size={20} color="#1F2937" />
          </TouchableOpacity>
        </View>

        {/* Cartão Principal: Informação da Tarefa */}
        <View style={styles.card}>
          <View style={styles.tagsContainer}>
            <View style={styles.tagBlue}>
              <Text style={styles.tagTextBlue}>Em curso</Text>
            </View>
            <View style={styles.tagOrange}>
              <Text style={styles.tagTextOrange}>Prioridade alta</Text>
            </View>
          </View>

          <Text style={styles.taskTitle}>Entregar relatório de Física</Text>

          <View style={styles.metaContainer}>
            <View style={styles.metaRow}>
              <Calendar size={18} color="#9CA3AF" style={styles.metaIcon} />
              <Text style={styles.metaText}>Entrega: 24 out, 23:59</Text>
            </View>
            <View style={styles.metaRow}>
              <Tag size={18} color="#9CA3AF" style={styles.metaIcon} />
              <Text style={styles.metaText}>Categoria: Escola</Text>
            </View>
          </View>
        </View>

        {/* Cartão Secundário: Descrição */}
        <View style={styles.card}>
          <Text style={styles.descriptionTitle}>Descrição</Text>
          <Text style={styles.descriptionText}>
            Relatório da experiência do pêndulo simples. Incluir tabela de medições, gráfico e conclusão. Entregar em PDF no Moodle.
          </Text>
        </View>

      </ScrollView>

      {/* Barra de Ações Fixa no Fundo */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.deleteButton}>
          <Trash2 size={24} color="#EF4444" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.completeButton}>
          <Text style={styles.completeButtonText}>Marcar como concluída</Text>
        </TouchableOpacity>
      </View>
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
  tagOrange: {
    backgroundColor: '#FFF7ED',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagTextOrange: {
    color: '#C2410C',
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
  metaContainer: {
    gap: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaIcon: {
    marginRight: 10,
  },
  metaText: {
    color: '#6B7280',
    fontSize: 14,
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