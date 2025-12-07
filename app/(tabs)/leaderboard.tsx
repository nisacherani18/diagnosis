/**
 * ============================================
 * HALAMAN STATISTIK DIAGNOSA
 * ============================================
 * 
 * Menampilkan statistik dan informasi tentang aplikasi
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

interface Statistics {
  totalDiagnosis: number;
  averagePercentage: number;
  highestPercentage: number;
  lowestPercentage: number;
  mostCommonSymptoms: { symptom: string; count: number }[];
}

const STORAGE_KEY = '@diagnosa_ascariasis:history';

export default function StatisticsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [stats, setStats] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const history = JSON.parse(data);
        calculateStats(history);
      } else {
        setStats(null);
      }
    } catch (error) {
      console.error('Error loading statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (history: any[]) => {
    if (history.length === 0) {
      setStats(null);
      return;
    }

    const percentages = history.map((h) => h.percentage);
    const totalDiagnosis = history.length;
    const averagePercentage = Math.round(
      percentages.reduce((a, b) => a + b, 0) / totalDiagnosis
    );
    const highestPercentage = Math.max(...percentages);
    const lowestPercentage = Math.min(...percentages);

    // Count symptoms
    const symptomCounts: Record<string, number> = {};
    history.forEach((h) => {
      h.symptoms.forEach((symptomId: string) => {
        symptomCounts[symptomId] = (symptomCounts[symptomId] || 0) + 1;
      });
    });

    const mostCommonSymptoms = Object.entries(symptomCounts)
      .map(([symptomId, count]) => {
        const symptom = SYMPTOMS.find((s) => s.id === symptomId);
        return { symptom: symptom?.name || symptomId, count };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    setStats({
      totalDiagnosis,
      averagePercentage,
      highestPercentage,
      lowestPercentage,
      mostCommonSymptoms,
    });
  };

  const StatCard = ({ icon, label, value, color = '#4ecdc4' }: any) => (
    <View style={styles.statCard}>
      <View style={[styles.statIconContainer, { backgroundColor: color + '20' }]}>
        <MaterialIcons name={icon} size={24} color={color} />
      </View>
      <View style={styles.statContent}>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={[styles.statValue, { color }]}>{value}</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <StatusBar style="dark" />
        <View style={styles.centerContainer}>
          <Text style={styles.loadingText}>Memuat statistik...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Statistik Diagnosa</Text>
      </View>

      {!stats ? (
        <View style={styles.centerContainer}>
          <MaterialIcons name="bar-chart" size={80} color="#666" />
          <Text style={styles.emptyText}>Belum ada data statistik</Text>
          <Text style={styles.emptySubtext}>
            Lakukan diagnosa untuk melihat statistik di sini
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
          {/* Overview Stats */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📊 Ringkasan</Text>
            <View style={styles.statsGrid}>
              <StatCard
                icon="assessment"
                label="Total Diagnosa"
                value={stats.totalDiagnosis}
                color="#4ecdc4"
              />
              <StatCard
                icon="trending-up"
                label="Rata-rata"
                value={`${stats.averagePercentage}%`}
                color="#4ecdc4"
              />
              <StatCard
                icon="arrow-upward"
                label="Tertinggi"
                value={`${stats.highestPercentage}%`}
                color="#ff8800"
              />
              <StatCard
                icon="arrow-downward"
                label="Terendah"
                value={`${stats.lowestPercentage}%`}
                color="#4ecdc4"
              />
                </View>
          </View>

          {/* Most Common Symptoms */}
          {stats.mostCommonSymptoms.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🔍 Gejala Paling Sering</Text>
              <View style={styles.symptomsCard}>
                {stats.mostCommonSymptoms.map((item, index) => (
                  <View key={index} style={styles.symptomStatRow}>
                    <View style={styles.symptomStatLeft}>
                      <View style={styles.rankBadge}>
                        <Text style={styles.rankText}>#{index + 1}</Text>
                      </View>
                      <Text style={styles.symptomStatName}>{item.symptom}</Text>
                    </View>
                    <View style={styles.countBadge}>
                      <Text style={styles.countText}>{item.count}x</Text>
                    </View>
                    </View>
                  ))}
              </View>
            </View>
          )}

          {/* Info Card */}
          <View style={styles.infoCard}>
            <MaterialIcons name="info" size={24} color="#4ecdc4" />
            <Text style={styles.infoText}>
              Statistik ini dihitung berdasarkan riwayat diagnosa yang Anda lakukan.
              Data disimpan secara lokal di perangkat Anda.
            </Text>
          </View>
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
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#FFE4E1',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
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
    backgroundColor: '#FF69B4',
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    borderWidth: 2,
    borderColor: '#FFE4E1',
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statContent: {
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'System',
    color: '#999',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  symptomsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  symptomStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#FFE4E1',
  },
  symptomStatLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF69B4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  symptomStatName: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    flex: 1,
  },
  countBadge: {
    backgroundColor: '#FFF0F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  countText: {
    color: '#FF69B4',
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
});
