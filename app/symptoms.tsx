/**
 * ============================================
 * HALAMAN CHECKLIST GEJALA
 * ============================================
 * 
 * Halaman ini menampilkan daftar gejala Ascariasis
 * dalam bentuk checkbox untuk dipilih user
 */

import { SYMPTOMS } from '@/constants/symptoms';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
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

export default function SymptomsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { useLocalSearchParams } = require('expo-router');
  const params = useLocalSearchParams();
  const patientData = params.patientData ? JSON.parse(params.patientData as string) : null;
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms((prev) => {
      if (prev.includes(symptomId)) {
        return prev.filter((id) => id !== symptomId);
      } else {
        return [...prev, symptomId];
      }
    });
  };

  const handleContinue = () => {
    if (selectedSymptoms.length === 0) {
      alert('Silakan pilih minimal satu gejala');
      return;
    }
    // Navigate to confidence level page with selected symptoms and patient data
    router.push({
      pathname: '/confidence',
      params: {
        symptoms: JSON.stringify(selectedSymptoms),
        patientData: JSON.stringify(patientData),
      },
    });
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
        <Text style={styles.title}>Pilih Gejala</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Instructions */}
      <View style={styles.instructionsContainer}>
        <MaterialIcons name="info-outline" size={20} color="#FF69B4" />
        <Text style={styles.instructionsText}>
          Centang semua gejala yang Anda alami
        </Text>
      </View>

      {/* Symptoms List */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {SYMPTOMS.map((symptom) => {
          const isSelected = selectedSymptoms.includes(symptom.id);
          return (
            <TouchableOpacity
              key={symptom.id}
              style={[styles.symptomItem, isSelected && styles.symptomItemSelected]}
              onPress={() => toggleSymptom(symptom.id)}
              activeOpacity={0.7}
            >
              <View style={styles.checkboxContainer}>
                <View
                  style={[
                    styles.checkbox,
                    isSelected && styles.checkboxSelected,
                  ]}
                >
                  {isSelected && (
                    <MaterialIcons name="check" size={20} color="#fff" />
                  )}
                </View>
              </View>
              <Text style={[styles.symptomText, isSelected && styles.symptomTextSelected]}>
                {symptom.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Continue Button */}
      <View style={styles.footer}>
        <Text style={styles.selectedCount}>
          {selectedSymptoms.length} gejala dipilih
        </Text>
        <TouchableOpacity
          style={[
            styles.continueButton,
            selectedSymptoms.length === 0 && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={selectedSymptoms.length === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Lanjut</Text>
          <MaterialIcons name="arrow-forward" size={20} color="#fff" />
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
  symptomItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#FFE4E1',
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  symptomItemSelected: {
    borderColor: '#FF69B4',
    backgroundColor: '#FFF0F5',
    shadowOpacity: 0.2,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#FFB6C1',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  checkboxSelected: {
    backgroundColor: '#FF69B4',
    borderColor: '#FF69B4',
  },
  symptomText: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#666',
    flex: 1,
  },
  symptomTextSelected: {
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
  selectedCount: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#999',
    marginBottom: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  continueButton: {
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
  continueButtonDisabled: {
    backgroundColor: '#FFB6C1',
    opacity: 0.5,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#fff',
    marginRight: 8,
  },
});

