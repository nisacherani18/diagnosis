/**
 * ============================================
 * HALAMAN INPUT TINGKAT KEYAKINAN USER
 * ============================================
 * 
 * Untuk setiap gejala yang dipilih, user menginput
 * tingkat keyakinan (CF User) menggunakan slider
 */

import { SYMPTOMS } from '@/constants/symptoms';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CONFIDENCE_LEVELS = [
  { label: 'Tidak yakin', value: 0.0 },
  { label: 'Sedikit yakin', value: 0.2 },
  { label: 'Cukup yakin', value: 0.4 },
  { label: 'Yakin', value: 0.6 },
  { label: 'Sangat yakin', value: 0.8 },
  { label: 'Sangat pasti', value: 1.0 },
];

export default function ConfidenceScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams();
  const selectedSymptomIds: string[] = JSON.parse(
    (params.symptoms as string) || '[]'
  );

  const [confidenceValues, setConfidenceValues] = useState<Record<string, number>>(
    () => {
      const initial: Record<string, number> = {};
      selectedSymptomIds.forEach((id) => {
        initial[id] = 0.6; // Default: Yakin
      });
      return initial;
    }
  );

  const selectedSymptoms = SYMPTOMS.filter((s) =>
    selectedSymptomIds.includes(s.id)
  );

  const setConfidence = (symptomId: string, value: number) => {
    setConfidenceValues((prev) => ({
      ...prev,
      [symptomId]: value,
    }));
  };

  const patientData = params.patientData ? JSON.parse(params.patientData as string) : null;

  const handleCalculate = () => {
    // Navigate to result page with confidence values and patient data
    router.push({
      pathname: '/result',
      params: {
        symptoms: JSON.stringify(selectedSymptomIds),
        confidence: JSON.stringify(confidenceValues),
        patientData: JSON.stringify(patientData),
      },
    });
  };

  const getConfidenceLabel = (value: number): string => {
    const level = CONFIDENCE_LEVELS.find((l) => l.value === value);
    return level ? level.label : 'Tidak yakin';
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
        <Text style={styles.title}>Tingkat Keyakinan</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Instructions */}
      <View style={styles.instructionsContainer}>
        <MaterialIcons name="info-outline" size={20} color="#FF69B4" />
        <Text style={styles.instructionsText}>
          Pilih tingkat keyakinan untuk setiap gejala
        </Text>
      </View>

      {/* Confidence Inputs */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {selectedSymptoms.map((symptom) => {
          const currentValue = confidenceValues[symptom.id] || 0.6;
          return (
            <View key={symptom.id} style={styles.confidenceCard}>
              <Text style={styles.symptomName}>{symptom.name}</Text>
              <Text style={styles.question}>
                Seberapa yakin Anda mengalami gejala ini?
              </Text>
              
              <View style={styles.currentValueContainer}>
                <Text style={styles.currentValueLabel}>Keyakinan saat ini:</Text>
                <Text style={styles.currentValueText}>
                  {getConfidenceLabel(currentValue)} ({Math.round(currentValue * 100)}%)
                </Text>
              </View>

              <View style={styles.optionsContainer}>
                {CONFIDENCE_LEVELS.map((level) => {
                  const isSelected = currentValue === level.value;
                  return (
                    <TouchableOpacity
                      key={level.value}
                      style={[
                        styles.optionButton,
                        isSelected && styles.optionButtonSelected,
                      ]}
                      onPress={() => setConfidence(symptom.id, level.value)}
                      activeOpacity={0.7}
                    >
                      <View
                        style={[
                          styles.optionRadio,
                          isSelected && styles.optionRadioSelected,
                        ]}
                      >
                        {isSelected && (
                          <View style={styles.optionRadioInner} />
                        )}
                      </View>
                      <Text
                        style={[
                          styles.optionText,
                          isSelected && styles.optionTextSelected,
                        ]}
                      >
                        {level.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Calculate Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.calculateButton}
          onPress={handleCalculate}
          activeOpacity={0.8}
        >
          <MaterialIcons name="calculate" size={24} color="#fff" />
          <Text style={styles.calculateButtonText}>Hitung Diagnosa</Text>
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
  instructionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#FFE4E1',
  },
  instructionsText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#FF69B4',
    marginLeft: 8,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  confidenceCard: {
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
  symptomName: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginBottom: 8,
  },
  question: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    marginBottom: 16,
  },
  currentValueContainer: {
    backgroundColor: '#FFF0F5',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFE4E1',
  },
  currentValueLabel: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#999',
  },
  currentValueText: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
  },
  optionsContainer: {
    gap: 8,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#FFF0F5',
    borderWidth: 2,
    borderColor: '#FFE4E1',
  },
  optionButtonSelected: {
    borderColor: '#FF69B4',
    backgroundColor: '#FFE4E1',
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFB6C1',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionRadioSelected: {
    borderColor: '#FF69B4',
  },
  optionRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF69B4',
  },
  optionText: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#666',
  },
  optionTextSelected: {
    color: '#FF69B4',
    fontWeight: '600',
    fontFamily: 'System',
  },
  footer: {
    padding: 20,
    borderTopWidth: 2,
    borderTopColor: '#FFE4E1',
    backgroundColor: '#FFFFFF',
  },
  calculateButton: {
    backgroundColor: '#FF69B4',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  calculateButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#fff',
    marginLeft: 8,
  },
});

