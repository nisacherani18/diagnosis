/**
 * ============================================
 * HALAMAN UTAMA - DIAGNOSA ASCARIASIS
 * ============================================
 * 
 * Halaman ini menampilkan 3 tombol utama:
 * 1. Mulai Diagnosa
 * 2. Tentang Penyakit Ascariasis
 * 3. Informasi Developer / Info Aplikasi
 */

import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconWrapper}>
          <MaterialIcons name="medical-services" size={70} color="#FF69B4" />
        </View>
        <Text style={styles.title}>Diagnosa Ascariasis</Text>
        <Text style={styles.subtitle}>
          Aplikasi Diagnosa Penyakit Ascariasis{'\n'}
          Menggunakan Metode Certainty Factor
        </Text>
      </View>

      {/* Menu Buttons */}
      <View style={styles.menuContainer}>
        {/* Tombol 1: Mulai Diagnosa */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => router.push('/patient-form')}
          activeOpacity={0.8}
        >
          <View style={[styles.buttonIconContainer, { backgroundColor: '#FF69B4' }]}>
            <MaterialIcons name="play-arrow" size={40} color="#fff" />
          </View>
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonText}>Mulai Diagnosa</Text>
            <Text style={styles.buttonSubtext}>
              Pilih gejala yang Anda alami
            </Text>
          </View>
        </TouchableOpacity>

        {/* Tombol 2: Tentang Penyakit */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => router.push('/disease-info')}
          activeOpacity={0.8}
        >
          <View style={[styles.buttonIconContainer, { backgroundColor: '#FFB6C1' }]}>
            <MaterialIcons name="info" size={40} color="#fff" />
          </View>
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonText}>Tentang Penyakit Ascariasis</Text>
            <Text style={styles.buttonSubtext}>
              Pelajari tentang Ascariasis
            </Text>
          </View>
        </TouchableOpacity>

        {/* Tombol 3: Info Aplikasi */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => router.push('/(tabs)/info')}
          activeOpacity={0.8}
        >
          <View style={[styles.buttonIconContainer, { backgroundColor: '#FFC0CB' }]}>
            <MaterialIcons name="developer-mode" size={40} color="#fff" />
          </View>
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonText}>Informasi Developer</Text>
            <Text style={styles.buttonSubtext}>
              Info Aplikasi & Developer
            </Text>
          </View>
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
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  iconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFE4E1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginTop: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    fontFamily: 'System',
    color: '#666',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  menuButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 2,
    borderColor: '#FFE4E1',
  },
  buttonIconContainer: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#FF69B4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonTextContainer: {
    flex: 1,
  },
  buttonText: {
    fontSize: 19,
    fontWeight: 'bold',
    fontFamily: 'System',
    color: '#FF69B4',
    marginBottom: 4,
  },
  buttonSubtext: {
    fontSize: 13,
    fontFamily: 'System',
    color: '#999',
    fontWeight: '400',
  },
});
