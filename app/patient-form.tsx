/**
 * ============================================
 * HALAMAN FORM INPUT DATA PASIEN
 * ============================================
 * 
 * Form untuk mengisi data pasien sebelum diagnosa
 */

import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PatientFormScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    namaLengkap: '',
    usia: '',
    jenisKelamin: '',
    beratBadan: '',
    pernahCacingan: '',
    tinggalAreaRawan: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleContinue = () => {
    // Validasi
    if (!formData.namaLengkap.trim()) {
      alert('Silakan isi Nama Lengkap');
      return;
    }
    if (!formData.usia.trim()) {
      alert('Silakan isi Usia');
      return;
    }
    if (!formData.jenisKelamin) {
      alert('Silakan pilih Jenis Kelamin');
      return;
    }
    if (!formData.beratBadan.trim()) {
      alert('Silakan isi Berat Badan');
      return;
    }
    if (!formData.pernahCacingan) {
      alert('Silakan pilih apakah pernah cacingan');
      return;
    }
    if (!formData.tinggalAreaRawan) {
      alert('Silakan pilih apakah tinggal di area rawan');
      return;
    }

    // Navigate to symptoms page with patient data
    router.push({
      pathname: '/symptoms',
      params: { patientData: JSON.stringify(formData) },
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
        <Text style={styles.title}>Data Pasien</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Info */}
        <View style={styles.infoBox}>
          <MaterialIcons name="info" size={20} color="#FF69B4" />
          <Text style={styles.infoText}>
            Mohon isi data berikut untuk keperluan diagnosa dan catatan hasil
          </Text>
        </View>

        {/* Nama Lengkap */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            1. Nama Lengkap <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan nama lengkap"
            placeholderTextColor="#999"
            value={formData.namaLengkap}
            onChangeText={(value) => handleInputChange('namaLengkap', value)}
          />
        </View>

        {/* Usia */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            2. Usia <Text style={styles.required}>*</Text>
          </Text>
          <Text style={styles.hint}>Infeksi cacing banyak terjadi pada usia tertentu</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan usia (tahun)"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={formData.usia}
            onChangeText={(value) => handleInputChange('usia', value)}
          />
        </View>

        {/* Jenis Kelamin */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            3. Jenis Kelamin <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.radioGroup}>
            <TouchableOpacity
              style={[
                styles.radioButton,
                formData.jenisKelamin === 'Laki-laki' && styles.radioButtonSelected,
              ]}
              onPress={() => handleInputChange('jenisKelamin', 'Laki-laki')}
            >
              <View style={styles.radioCircle}>
                {formData.jenisKelamin === 'Laki-laki' && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <Text
                style={[
                  styles.radioText,
                  formData.jenisKelamin === 'Laki-laki' && styles.radioTextSelected,
                ]}
              >
                Laki-laki
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.radioButton,
                formData.jenisKelamin === 'Perempuan' && styles.radioButtonSelected,
              ]}
              onPress={() => handleInputChange('jenisKelamin', 'Perempuan')}
            >
              <View style={styles.radioCircle}>
                {formData.jenisKelamin === 'Perempuan' && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <Text
                style={[
                  styles.radioText,
                  formData.jenisKelamin === 'Perempuan' && styles.radioTextSelected,
                ]}
              >
                Perempuan
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Berat Badan */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            4. Berat Badan (kg) <Text style={styles.required}>*</Text>
          </Text>
          <Text style={styles.hint}>Untuk saran dosis obat cacing</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan berat badan (kg)"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={formData.beratBadan}
            onChangeText={(value) => handleInputChange('beratBadan', value)}
          />
        </View>

        {/* Riwayat Cacingan */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            5. Pernah cacingan? <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.radioGroup}>
            <TouchableOpacity
              style={[
                styles.radioButton,
                formData.pernahCacingan === 'Ya' && styles.radioButtonSelected,
              ]}
              onPress={() => handleInputChange('pernahCacingan', 'Ya')}
            >
              <View style={styles.radioCircle}>
                {formData.pernahCacingan === 'Ya' && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <Text
                style={[
                  styles.radioText,
                  formData.pernahCacingan === 'Ya' && styles.radioTextSelected,
                ]}
              >
                Ya
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.radioButton,
                formData.pernahCacingan === 'Tidak' && styles.radioButtonSelected,
              ]}
              onPress={() => handleInputChange('pernahCacingan', 'Tidak')}
            >
              <View style={styles.radioCircle}>
                {formData.pernahCacingan === 'Tidak' && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <Text
                style={[
                  styles.radioText,
                  formData.pernahCacingan === 'Tidak' && styles.radioTextSelected,
                ]}
              >
                Tidak
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tinggal di Area Rawan */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>
            6. Tinggal di area rawan? <Text style={styles.required}>*</Text>
          </Text>
          <Text style={styles.hint}>
            Area dengan sanitasi buruk atau endemik cacing
          </Text>
          <View style={styles.radioGroup}>
            <TouchableOpacity
              style={[
                styles.radioButton,
                formData.tinggalAreaRawan === 'Ya' && styles.radioButtonSelected,
              ]}
              onPress={() => handleInputChange('tinggalAreaRawan', 'Ya')}
            >
              <View style={styles.radioCircle}>
                {formData.tinggalAreaRawan === 'Ya' && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <Text
                style={[
                  styles.radioText,
                  formData.tinggalAreaRawan === 'Ya' && styles.radioTextSelected,
                ]}
              >
                Ya
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.radioButton,
                formData.tinggalAreaRawan === 'Tidak' && styles.radioButtonSelected,
              ]}
              onPress={() => handleInputChange('tinggalAreaRawan', 'Tidak')}
            >
              <View style={styles.radioCircle}>
                {formData.tinggalAreaRawan === 'Tidak' && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <Text
                style={[
                  styles.radioText,
                  formData.tinggalAreaRawan === 'Tidak' && styles.radioTextSelected,
                ]}
              >
                Tidak
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#FFE4E1',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#FF69B4',
    marginLeft: 12,
    flex: 1,
    fontWeight: '500',
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginBottom: 8,
  },
  required: {
    color: '#FF1493',
  },
  hint: {
    fontSize: 12,
    fontFamily: 'System',
    color: '#999',
    marginBottom: 8,
    fontStyle: 'italic',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: 'System',
    color: '#333',
    borderWidth: 2,
    borderColor: '#FFE4E1',
  },
  radioGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  radioButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#FFE4E1',
  },
  radioButtonSelected: {
    borderColor: '#FF69B4',
    backgroundColor: '#FFF0F5',
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFB6C1',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF69B4',
  },
  radioText: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#666',
  },
  radioTextSelected: {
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
  continueButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#fff',
    marginRight: 8,
  },
});

