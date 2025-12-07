/**
 * ============================================
 * HALAMAN HASIL DIAGNOSA
 * ============================================
 * 
 * Menampilkan hasil perhitungan CF dan saran medis
 */

import { SYMPTOMS } from '@/constants/symptoms';
import {
    calculateFinalCF,
    cfToPercentage,
    interpretResult,
} from '@/utils/certaintyFactor';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const STORAGE_KEY = '@diagnosa_ascariasis:history';

export default function ResultScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const selectedSymptomIds: string[] = JSON.parse(
    (params.symptoms as string) || '[]'
  );
  const confidenceValues: Record<string, number> = JSON.parse(
    (params.confidence as string) || '{}'
  );
  const patientData = params.patientData ? JSON.parse(params.patientData as string) : null;

  // Prepare data for calculation
  const selectedSymptomsData = selectedSymptomIds.map((id) => ({
    symptomId: id,
    cfUser: confidenceValues[id] || 0.6,
  }));

  const symptomsData = SYMPTOMS.map((s) => ({
    id: s.id,
    mb: s.mb,
    md: s.md,
  }));

  // Calculate CF for each symptom to find dominant ones
  const symptomCFs = useMemo(() => {
    return selectedSymptomIds.map((id) => {
      const symptom = SYMPTOMS.find((s) => s.id === id);
      const cfUser = confidenceValues[id] || 0.6;
      if (symptom) {
        const cf = (symptom.mb - symptom.md) * cfUser;
        return { id, name: symptom.name, cf };
      }
      return { id, name: '', cf: 0 };
    });
  }, [selectedSymptomIds, confidenceValues]);

  // Get top 3 dominant symptoms
  const dominantSymptoms = symptomCFs
    .sort((a, b) => b.cf - a.cf)
    .slice(0, 3)
    .map((s) => s.name);

  // Calculate CF
  const finalCF = calculateFinalCF(selectedSymptomsData, symptomsData);
  const percentage = cfToPercentage(finalCF);
  const interpretation = interpretResult(percentage);

  // Get selected symptom names
  const selectedSymptomNames = selectedSymptomIds
    .map((id) => SYMPTOMS.find((s) => s.id === id)?.name)
    .filter(Boolean) as string[];

  // Calculate dosage recommendation based on weight
  const getDosageRecommendation = () => {
    if (!patientData?.beratBadan) return 'Konsultasi dengan dokter untuk dosis yang tepat';
    
    const weight = parseFloat(patientData.beratBadan);
    if (isNaN(weight)) return 'Konsultasi dengan dokter untuk dosis yang tepat';
    
    // Albendazole dosage: 400mg for adults, 200mg for children <20kg
    if (weight >= 20) {
      return 'Albendazole 400 mg sekali minum (atau Mebendazole 500 mg sekali minum)';
    } else {
      return 'Albendazole 200 mg sekali minum (atau Mebendazole 250 mg sekali minum)';
    }
  };

  // Save to history
  useEffect(() => {
    const saveToHistory = async () => {
      try {
        const historyData = await AsyncStorage.getItem(STORAGE_KEY);
        const history = historyData ? JSON.parse(historyData) : [];
        
        const newEntry = {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          percentage,
          symptoms: selectedSymptomIds,
          confidence: confidenceValues,
          patientData: patientData,
        };
        
        history.push(newEntry);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(history));
      } catch (error) {
        console.error('Error saving to history:', error);
      }
    };
    
    saveToHistory();
  }, []);

  const handleRediagnose = () => {
    router.push('/patient-form');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <MaterialIcons name="arrow-back" size={24} color="#FF69B4" />
        </TouchableOpacity>
        <Text style={styles.title}>Hasil Diagnosa</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Patient Info */}
        {patientData && (
          <View style={styles.patientCard}>
            <Text style={styles.patientTitle}>Data Pasien</Text>
            <View style={styles.patientInfo}>
              <Text style={styles.patientText}>
                <Text style={styles.patientLabel}>Nama:</Text> {patientData.namaLengkap}
              </Text>
              <Text style={styles.patientText}>
                <Text style={styles.patientLabel}>Usia:</Text> {patientData.usia} tahun
              </Text>
              <Text style={styles.patientText}>
                <Text style={styles.patientLabel}>Jenis Kelamin:</Text> {patientData.jenisKelamin}
              </Text>
              <Text style={styles.patientText}>
                <Text style={styles.patientLabel}>Berat Badan:</Text> {patientData.beratBadan} kg
              </Text>
            </View>
          </View>
        )}

        {/* Result Card */}
        <View style={styles.resultCard}>
          <View style={styles.percentageContainer}>
            <Text style={styles.percentageLabel}>Kemungkinan Anda terkena Ascariasis</Text>
            <Text style={[styles.percentageValue, { color: interpretation.color }]}>
              {percentage}%
            </Text>
          </View>

          <View style={styles.interpretationContainer}>
            <MaterialIcons
              name={
                interpretation.level === 'sangat_tinggi' || interpretation.level === 'tinggi'
                  ? 'warning'
                  : 'info'
              }
              size={24}
              color={interpretation.color}
            />
            <Text style={[styles.interpretationText, { color: interpretation.color }]}>
              {interpretation.message}
            </Text>
          </View>
        </View>

        {/* Dominant Symptoms */}
        {dominantSymptoms.length > 0 && (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Gejala Dominan</Text>
            {dominantSymptoms.map((name, index) => (
              <View key={index} style={styles.symptomItem}>
                <MaterialIcons name="star" size={20} color="#FF69B4" />
                <Text style={styles.symptomItemText}>{name}</Text>
              </View>
            ))}
          </View>
        )}

        {/* All Symptoms */}
        {selectedSymptomNames.length > 0 && (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Semua Gejala yang Ditemukan</Text>
            {selectedSymptomNames.map((name, index) => (
              <View key={index} style={styles.symptomItem}>
                <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
                <Text style={styles.symptomItemText}>{name}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Medical Advice */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Rekomendasi</Text>
          
          <View style={styles.adviceItem}>
            <MaterialIcons name="medication" size={20} color="#FF69B4" />
            <View style={styles.adviceContent}>
              <Text style={styles.adviceTitle}>Dosis Obat Cacing:</Text>
              <Text style={styles.adviceText}>
                {getDosageRecommendation()}
              </Text>
            </View>
          </View>

          <View style={styles.adviceItem}>
            <MaterialIcons name="local-hospital" size={20} color="#FF69B4" />
            <Text style={styles.adviceText}>
              Periksa ke puskesmas jika kondisi memburuk
            </Text>
          </View>

          <View style={styles.adviceItem}>
            <MaterialIcons name="sanitizer" size={20} color="#FF69B4" />
            <Text style={styles.adviceText}>
              Jaga kebersihan makanan & tangan
            </Text>
          </View>
        </View>

        {/* Disclaimer */}
        <View style={styles.disclaimerCard}>
          <MaterialIcons name="info" size={20} color="#FFB6C1" />
          <Text style={styles.disclaimerText}>
            Hasil diagnosa ini hanya sebagai acuan awal. Untuk diagnosa yang akurat,
            segera konsultasi dengan tenaga medis profesional.
          </Text>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={handleRediagnose}
          activeOpacity={0.8}
        >
          <MaterialIcons name="refresh" size={20} color="#FF69B4" />
          <Text style={styles.secondaryButtonText}>Diagnosa Ulang</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/(tabs)')}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Kembali ke Beranda</Text>
        </TouchableOpacity>
      </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 2,
    borderBottomColor: '#FFE4E1',
  },
  backButton: {
    padding: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  patientCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FFE4E1',
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  patientTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginBottom: 12,
  },
  patientInfo: {
    gap: 8,
  },
  patientText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
  },
  patientLabel: {
    fontWeight: '600',
    fontFamily: 'System',
    color: '#FF69B4',
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFE4E1',
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  percentageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  percentageLabel: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#666',
    marginBottom: 12,
    fontWeight: '500',
  },
  percentageValue: {
    fontSize: 64,
    fontWeight: 'bold',
    fontFamily: 'System',
    marginBottom: 8,
  },
  interpretationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F5',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    borderWidth: 1,
    borderColor: '#FFE4E1',
  },
  interpretationText: {
    fontSize: 16,
    fontFamily: 'System',
    marginLeft: 12,
    flex: 1,
    fontWeight: '600',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FFE4E1',
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginBottom: 16,
  },
  symptomItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  symptomItemText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    marginLeft: 12,
    flex: 1,
  },
  adviceItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  adviceContent: {
    flex: 1,
    marginLeft: 12,
  },
  adviceTitle: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'System',
    color: '#FF69B4',
    marginBottom: 4,
  },
  adviceText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
  disclaimerCard: {
    flexDirection: 'row',
    backgroundColor: '#FFE4E1',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  disclaimerText: {
    fontSize: 12,
    fontFamily: 'System',
    color: '#FF69B4',
    marginLeft: 12,
    flex: 1,
    lineHeight: 18,
    fontWeight: '500',
  },
  footer: {
    padding: 20,
    borderTopWidth: 2,
    borderTopColor: '#FFE4E1',
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#FF69B4',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#fff',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FF69B4',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginLeft: 8,
  },
});
