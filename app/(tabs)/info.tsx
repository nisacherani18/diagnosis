/**
 * ============================================
 * HALAMAN TENTANG APLIKASI
 * ============================================
 * 
 * Menampilkan informasi tentang aplikasi dan developer
 */

import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
    Linking, ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function InfoScreen() {
  const insets = useSafeAreaInsets();

  const handleEmailPress = () => {
    Linking.openURL('mailto:cheraninisa@gmail.com');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Tentang Aplikasi</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* App Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.iconWrapper}>
            <MaterialIcons name="medical-services" size={80} color="#FF69B4" />
          </View>
        </View>
        
        {/* App Title */}
        <Text style={styles.appTitle}>Diagnosa Ascariasis</Text>
        <Text style={styles.appSubtitle}>
          Aplikasi Diagnosa Penyakit Ascariasis{'\n'}
          Menggunakan Metode Certainty Factor
        </Text>
        
        <View style={styles.divider} />

        {/* Developer Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👩‍💻 Developer</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <MaterialIcons name="person" size={24} color="#FF69B4" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Nama</Text>
                <Text style={styles.infoValue}>Nisa Cherani Sutansi</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <MaterialIcons name="email" size={24} color="#FF69B4" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Email</Text>
                <TouchableOpacity onPress={handleEmailPress}>
                  <Text style={[styles.infoValue, styles.linkText]}>
                    cheraninisa@gmail.com
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Research Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📚 Informasi Penelitian</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <MaterialIcons name="school" size={24} color="#FF69B4" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Judul Penelitian</Text>
                <Text style={styles.infoValue}>
                  Sistem Pakar Diagnosa Penyakit Ascariasis{'\n'}
                  Menggunakan Metode Certainty Factor
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <MaterialIcons name="science" size={24} color="#FF69B4" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Metode</Text>
                <Text style={styles.infoValue}>Certainty Factor (CF)</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.iconBox}>
                <MaterialIcons name="calendar-today" size={24} color="#FF69B4" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Tahun Pengembangan</Text>
                <Text style={styles.infoValue}>2025</Text>
              </View>
            </View>
          </View>
        </View>

        {/* App Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📱 Fitur Aplikasi</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.featureItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.featureText}>
                Diagnosa penyakit Ascariasis berdasarkan gejala
              </Text>
            </View>
            
            <View style={styles.featureItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.featureText}>
                Perhitungan Certainty Factor untuk akurasi diagnosa
              </Text>
            </View>
            
            <View style={styles.featureItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.featureText}>
                Input tingkat keyakinan user untuk setiap gejala
              </Text>
            </View>
            
            <View style={styles.featureItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.featureText}>
                Informasi lengkap tentang penyakit Ascariasis
              </Text>
            </View>
            
            <View style={styles.featureItem}>
              <MaterialIcons name="check-circle" size={20} color="#FF69B4" />
              <Text style={styles.featureText}>
                Saran medis berdasarkan hasil diagnosa
              </Text>
            </View>
          </View>
        </View>

        {/* Technology Stack */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚙️ Teknologi</Text>
          
          <View style={styles.infoCard}>
            <Text style={styles.techText}>
              Aplikasi ini dibangun menggunakan React Native dan Expo untuk
              kompatibilitas lintas platform (iOS, Android, Web).
            </Text>
            <View style={styles.techList}>
              <Text style={styles.techItem}>• React Native</Text>
              <Text style={styles.techItem}>• Expo Router</Text>
              <Text style={styles.techItem}>• TypeScript</Text>
              <Text style={styles.techItem}>• Certainty Factor Algorithm</Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Nisa Cherani Sutansi</Text>
          <Text style={styles.footerText}>Made with ❤️ using React Native & Expo</Text>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconWrapper: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FFE4E1',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    textAlign: 'center',
    marginBottom: 5,
  },
  appSubtitle: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  divider: {
    height: 3,
    backgroundColor: '#FFE4E1',
    marginVertical: 20,
    borderRadius: 2,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginBottom: 15,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFE4E1',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#FFE4E1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    fontFamily: 'System',
    color: '#999',
    marginBottom: 5,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    fontFamily: 'System',
    color: '#333',
    fontWeight: '600',
  },
  linkText: {
    color: '#FF69B4',
    textDecorationLine: 'underline',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    marginLeft: 10,
    flex: 1,
    lineHeight: 20,
  },
  techText: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    lineHeight: 22,
    marginBottom: 12,
  },
  techList: {
    marginTop: 8,
  },
  techItem: {
    fontSize: 14,
    fontFamily: 'System',
    color: '#666',
    marginBottom: 6,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  footerText: {
    fontSize: 12,
    fontFamily: 'System',
    color: '#999',
    marginBottom: 5,
  },
});
