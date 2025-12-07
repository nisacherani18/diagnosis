/**
 * ============================================
 * HALAMAN INFORMASI PENYAKIT ASCARIASIS
 * ============================================
 * 
 * Menampilkan informasi lengkap tentang Ascariasis
 */

import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DiseaseInfoScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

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
        <Text style={styles.title}>Tentang Ascariasis</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* What is Ascariasis */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="info" size={24} color="#FF69B4" />
            <Text style={styles.sectionTitle}>Apa itu Ascariasis?</Text>
          </View>
          <Text style={styles.sectionText}>
            Ascariasis adalah infeksi yang disebabkan oleh cacing gelang (Ascaris lumbricoides).
            Ini adalah salah satu infeksi cacing yang paling umum di dunia, terutama di daerah
            dengan sanitasi yang buruk. Cacing ini hidup di usus kecil manusia dan dapat
            menyebabkan berbagai gejala gastrointestinal.
          </Text>
        </View>

        {/* Causes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="bug-report" size={24} color="#4ecdc4" />
            <Text style={styles.sectionTitle}>Penyebab</Text>
          </View>
          <Text style={styles.sectionText}>
            Ascariasis disebabkan oleh cacing Ascaris lumbricoides, yang merupakan cacing
            gelang parasit. Infeksi terjadi ketika seseorang menelan telur cacing yang
            terdapat dalam makanan atau air yang terkontaminasi tinja manusia yang terinfeksi.
          </Text>
        </View>

        {/* Transmission */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="swap-horiz" size={24} color="#4ecdc4" />
            <Text style={styles.sectionTitle}>Cara Penularan</Text>
          </View>
          <View style={styles.listContainer}>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Menelan telur cacing melalui makanan atau air yang terkontaminasi
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Kontak dengan tanah yang terkontaminasi tinja manusia
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Tidak mencuci tangan setelah menggunakan toilet atau sebelum makan
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Mengonsumsi sayuran mentah yang tidak dicuci dengan bersih
              </Text>
            </View>
          </View>
        </View>

        {/* Symptoms */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="sick" size={24} color="#4ecdc4" />
            <Text style={styles.sectionTitle}>Gejala Umum</Text>
          </View>
          <View style={styles.listContainer}>
            <View style={styles.listItem}>
              <MaterialIcons name="fiber-manual-record" size={12} color="#FF69B4" />
              <Text style={styles.listText}>Sakit perut</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="fiber-manual-record" size={12} color="#FF69B4" />
              <Text style={styles.listText}>Mual dan muntah</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="fiber-manual-record" size={12} color="#FF69B4" />
              <Text style={styles.listText}>Berat badan turun</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="fiber-manual-record" size={12} color="#FF69B4" />
              <Text style={styles.listText}>Diare atau konstipasi</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="fiber-manual-record" size={12} color="#FF69B4" />
              <Text style={styles.listText}>Perut kembung</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="fiber-manual-record" size={12} color="#FF69B4" />
              <Text style={styles.listText}>Nafsu makan menurun</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="fiber-manual-record" size={12} color="#FF69B4" />
              <Text style={styles.listText}>Lemas dan kelelahan</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="fiber-manual-record" size={12} color="#FF69B4" />
              <Text style={styles.listText}>Batuk (ketika larva migrasi ke paru-paru)</Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="fiber-manual-record" size={12} color="#FF69B4" />
              <Text style={styles.listText}>Demam ringan</Text>
            </View>
          </View>
        </View>

        {/* Prevention */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="shield" size={24} color="#4ecdc4" />
            <Text style={styles.sectionTitle}>Cara Pencegahan</Text>
          </View>
          <View style={styles.listContainer}>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Cuci tangan dengan sabun sebelum makan dan setelah menggunakan toilet
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Pastikan air minum bersih dan matang, atau gunakan air yang sudah disaring
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Cuci sayuran dan buah-buahan dengan bersih sebelum dikonsumsi
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Masak makanan hingga matang, terutama daging dan ikan
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Gunakan alas kaki saat berjalan di tanah yang mungkin terkontaminasi
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.listText}>
                Jaga kebersihan lingkungan, terutama sanitasi dan pembuangan tinja
              </Text>
            </View>
          </View>
        </View>

        {/* Treatment */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialIcons name="local-pharmacy" size={24} color="#4ecdc4" />
            <Text style={styles.sectionTitle}>Penanganan Awal</Text>
          </View>
          <Text style={styles.sectionText}>
            Jika Anda mengalami gejala yang mengarah pada Ascariasis, langkah-langkah
            penanganan awal yang dapat dilakukan:
          </Text>
          <View style={styles.listContainer}>
            <View style={styles.listItem}>
              <MaterialIcons name="medication" size={20} color="#4ecdc4" />
              <Text style={styles.listText}>
                Konsultasi dengan dokter untuk mendapatkan obat cacing yang tepat
                (albendazole atau mebendazole)
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="local-hospital" size={20} color="#4ecdc4" />
              <Text style={styles.listText}>
                Periksa ke puskesmas atau rumah sakit untuk diagnosa yang akurat
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="water-drop" size={20} color="#4ecdc4" />
              <Text style={styles.listText}>
                Minum air putih yang cukup untuk mencegah dehidrasi
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="restaurant" size={20} color="#4ecdc4" />
              <Text style={styles.listText}>
                Konsumsi makanan bergizi untuk meningkatkan daya tahan tubuh
              </Text>
            </View>
            <View style={styles.listItem}>
              <MaterialIcons name="sanitizer" size={20} color="#4ecdc4" />
              <Text style={styles.listText}>
                Terus jaga kebersihan untuk mencegah infeksi ulang
              </Text>
            </View>
          </View>
        </View>

        {/* Important Note */}
        <View style={styles.warningCard}>
          <MaterialIcons name="warning" size={24} color="#ffbb00" />
          <Text style={styles.warningText}>
            <Text style={styles.warningBold}>Penting:</Text> Informasi ini hanya sebagai
            edukasi. Untuk diagnosa dan pengobatan yang tepat, selalu konsultasi dengan
            tenaga medis profesional.
          </Text>
        </View>
      </ScrollView>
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
  section: {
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginLeft: 12,
  },
  sectionText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    lineHeight: 22,
    marginBottom: 12,
  },
  listContainer: {
    marginTop: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  listText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
  warningCard: {
    flexDirection: 'row',
    backgroundColor: '#FFE4E1',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  warningText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#FF69B4',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
    fontWeight: '500',
  },
  warningBold: {
    fontWeight: 'bold',
    fontFamily: 'System',
  },
});

