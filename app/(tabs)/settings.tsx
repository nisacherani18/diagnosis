/**
 * ============================================
 * HALAMAN RIWAYAT DIAGNOSA
 * ============================================
 * 
 * Menampilkan riwayat diagnosa yang pernah dilakukan user
 */

import { SYMPTOMS } from '@/constants/symptoms';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface DiagnosisHistory {
  id: string;
  date: string;
  percentage: number;
  symptoms: string[];
  confidence: Record<string, number>;
}

const STORAGE_KEY = '@diagnosa_ascariasis:history';

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [history, setHistory] = useState<DiagnosisHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        // Sort by date (newest first)
        const sorted = parsed.sort((a: DiagnosisHistory, b: DiagnosisHistory) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setHistory(sorted);
      }
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getPercentageColor = (percentage: number) => {
    if (percentage >= 80) return '#ff4444';
    if (percentage >= 60) return '#ff8800';
    if (percentage >= 40) return '#ffbb00';
    return '#4ecdc4';
  };

  const getPercentageLabel = (percentage: number) => {
    if (percentage >= 80) return 'Sangat Tinggi';
    if (percentage >= 60) return 'Tinggi';
    if (percentage >= 40) return 'Sedang';
    return 'Rendah';
  };

  const getSymptomName = (id: string) => {
    return SYMPTOMS.find((s) => s.id === id)?.name || id;
  };

  const clearHistory = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setHistory([]);
      alert('Riwayat berhasil dihapus');
    } catch (error) {
      console.error('Error clearing history:', error);
      alert('Gagal menghapus riwayat');
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <StatusBar style="dark" />
        <View style={styles.centerContainer}>
          <Text style={styles.loadingText}>Memuat riwayat...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Riwayat Diagnosa</Text>
        {history.length > 0 && (
          <TouchableOpacity onPress={clearHistory} style={styles.clearButton}>
            <MaterialIcons name="delete-outline" size={20} color="#ff4444" />
            <Text style={styles.clearButtonText}>Hapus</Text>
          </TouchableOpacity>
        )}
      </View>

      {history.length === 0 ? (
        <View style={styles.centerContainer}>
          <MaterialIcons name="history" size={80} color="#666" />
          <Text style={styles.emptyText}>Belum ada riwayat diagnosa</Text>
          <Text style={styles.emptySubtext}>
            Lakukan diagnosa untuk melihat riwayat di sini
          </Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => router.push('/symptoms')}
          >
            <MaterialIcons name="play-arrow" size={20} color="#fff" />
            <Text style={styles.startButtonText}>Mulai Diagnosa</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          {history.map((item) => {
            const color = getPercentageColor(item.percentage);
            const label = getPercentageLabel(item.percentage);
            
            return (
              <View key={item.id} style={styles.historyCard}>
                {/* Header Card */}
                <View style={styles.cardHeader}>
                  <View style={styles.dateContainer}>
                    <MaterialIcons name="schedule" size={16} color="#999" />
                    <Text style={styles.dateText}>{formatDate(item.date)}</Text>
                  </View>
                  <View style={[styles.percentageBadge, { backgroundColor: color + '20' }]}>
                    <Text style={[styles.percentageText, { color }]}>
                      {item.percentage}%
                    </Text>
                  </View>
                  </View>
                  
                {/* Result */}
                <View style={styles.resultContainer}>
                  <View style={styles.resultRow}>
                    <MaterialIcons name="trending-up" size={20} color={color} />
                    <View style={styles.resultInfo}>
                      <Text style={styles.resultLabel}>Probabilitas</Text>
                      <Text style={[styles.resultValue, { color }]}>
                        {label} ({item.percentage}%)
                      </Text>
                    </View>
                  </View>
                </View>
                
                {/* Symptoms */}
                <View style={styles.symptomsContainer}>
                  <Text style={styles.symptomsTitle}>
                    <MaterialIcons name="list" size={16} color="#4ecdc4" /> Gejala:
                  </Text>
                  <View style={styles.symptomsList}>
                    {item.symptoms.map((symptomId, index) => (
                      <View key={index} style={styles.symptomTag}>
                        <MaterialIcons name="check-circle" size={14} color="#4ecdc4" />
                        <Text style={styles.symptomTagText}>
                          {getSymptomName(symptomId)}
                </Text>
                      </View>
                    ))}
                  </View>
                </View>

                {/* View Details Button */}
                <TouchableOpacity
                  style={styles.viewButton}
                  onPress={() => {
                    router.push({
                      pathname: '/result',
                      params: {
                        symptoms: JSON.stringify(item.symptoms),
                        confidence: JSON.stringify(item.confidence),
                      },
                    });
                  }}
                >
                  <MaterialIcons name="visibility" size={16} color="#4ecdc4" />
                  <Text style={styles.viewButtonText}>Lihat Detail</Text>
              </TouchableOpacity>
              </View>
            );
          })}
      </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 2,
    borderBottomColor: '#FFE4E1',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  clearButtonText: {
    color: '#ff4444',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'System',
    marginLeft: 4,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    color: '#666',
    fontSize: 16,
    fontFamily: 'System',
    marginTop: 16,
  },
  emptyText: {
    color: '#FF69B4',
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'System',
    marginTop: 20,
    marginBottom: 8,
  },
  emptySubtext: {
    color: '#999',
    fontSize: 14,
    fontFamily: 'System',
    textAlign: 'center',
    marginBottom: 30,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'System',
    marginLeft: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FFE4E1',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dateText: {
    color: '#999',
    fontSize: 12,
    fontFamily: 'System',
    marginLeft: 6,
  },
  percentageBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  percentageText: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  resultContainer: {
    marginBottom: 16,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultInfo: {
    marginLeft: 12,
    flex: 1,
  },
  resultLabel: {
    fontSize: 12,
    fontFamily: 'System',
    color: '#999',
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  symptomsContainer: {
    marginBottom: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#FFE4E1',
  },
  symptomsTitle: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'System',
    color: '#FF69B4',
    marginBottom: 12,
  },
  symptomsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  symptomTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  symptomTagText: {
    fontSize: 12,
    fontFamily: 'System',
    color: '#666',
    marginLeft: 6,
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#FFF0F5',
    borderWidth: 1,
    borderColor: '#4ecdc4',
  },
  viewButtonText: {
    color: '#FF69B4',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'System',
    marginLeft: 6,
  },
});
