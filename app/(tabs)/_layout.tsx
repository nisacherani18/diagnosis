/**
 * ============================================
 * WATERMARK DEVELOPER
 * ============================================
 * Nama        : Nisa Cherani Sutansi
 * Email       : cheraninisa@gmail.com
 * Website     : audhighasu.com
 * ============================================
 * 
 * FILE: app/(tabs)/_layout.tsx
 * DESKRIPSI: Layout untuk tab navigation aplikasi Diagnosa Ascariasis
 * 
 * File ini mendefinisikan struktur navigasi tab di aplikasi.
 * Menggunakan expo-router untuk routing dan menampilkan 4 tab utama:
 * - Home: Halaman utama dengan menu aplikasi
 * - History: Riwayat diagnosa yang pernah dilakukan
 * - Statistics: Statistik dan data diagnosa
 * - Info: Halaman informasi developer dan aplikasi
 */

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      
      {/* ============================================
          TAB 1: HOME (HALAMAN UTAMA)
          ============================================ */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Beranda',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      
      {/* ============================================
          TAB 2: HISTORY (RIWAYAT DIAGNOSA)
          ============================================ */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Riwayat',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="clock.fill" color={color} />,
        }}
      />
      
      {/* ============================================
          TAB 3: STATISTICS (STATISTIK)
          ============================================ */}
      <Tabs.Screen
        name="leaderboard"
        options={{
          title: 'Statistik',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="chart.bar.fill" color={color} />,
        }}
      />
      
      {/* ============================================
          TAB 4: INFO (INFORMASI DEVELOPER)
          ============================================ */}
      <Tabs.Screen
        name="info"
        options={{
          title: 'Info',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="info.circle.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
