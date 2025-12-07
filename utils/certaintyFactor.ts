/**
 * Utility functions untuk perhitungan Certainty Factor (CF)
 * 
 * Rumus:
 * CF = (MB - MD) × CF_user
 * 
 * Untuk kombinasi beberapa gejala:
 * CFcombine = CF1 + CF2 × (1 - CF1)
 */


export interface SelectedSymptom {
  symptomId: string;
  cfUser: number; // Certainty Factor dari user (0.0 - 1.0)
}

/**
 * Menghitung CF untuk satu gejala
 * @param mb Measure of Belief dari pakar
 * @param md Measure of Disbelief dari pakar
 * @param cfUser Certainty Factor dari user
 * @returns CF hasil perhitungan
 */
export function calculateCF(mb: number, md: number, cfUser: number): number {
  return (mb - md) * cfUser;
}

/**
 * Menggabungkan beberapa CF menjadi satu nilai
 * @param cfs Array of CF values
 * @returns CF gabungan
 */
export function combineCFs(cfs: number[]): number {
  if (cfs.length === 0) return 0;
  if (cfs.length === 1) return cfs[0];

  let result = cfs[0];
  for (let i = 1; i < cfs.length; i++) {
    result = result + cfs[i] * (1 - result);
  }

  return result;
}

/**
 * Menghitung CF akhir dari gejala yang dipilih
 * @param selectedSymptoms Array gejala yang dipilih dengan CF user
 * @param symptomsData Data semua gejala dengan MB dan MD
 * @returns CF akhir (0.0 - 1.0)
 */
export function calculateFinalCF(
  selectedSymptoms: SelectedSymptom[],
  symptomsData: { id: string; mb: number; md: number }[]
): number {
  const cfs: number[] = [];

  for (const selected of selectedSymptoms) {
    const symptom = symptomsData.find((s) => s.id === selected.symptomId);
    if (symptom) {
      const cf = calculateCF(symptom.mb, symptom.md, selected.cfUser);
      cfs.push(cf);
    }
  }

  return combineCFs(cfs);
}

/**
 * Mengkonversi CF ke persentase
 * @param cf Certainty Factor (0.0 - 1.0)
 * @returns Persentase (0 - 100)
 */
export function cfToPercentage(cf: number): number {
  return Math.round(cf * 100);
}

/**
 * Mendapatkan interpretasi hasil berdasarkan persentase
 * @param percentage Persentase hasil diagnosa
 * @returns Object dengan level, message, dan color
 */
export function interpretResult(percentage: number): {
  level: 'rendah' | 'sedang' | 'tinggi' | 'sangat_tinggi';
  message: string;
  color: string;
} {
  if (percentage >= 80) {
    return {
      level: 'sangat_tinggi',
      message: 'Anda memiliki kemungkinan sangat tinggi mengalami Ascariasis.',
      color: '#ff4444',
    };
  } else if (percentage >= 60) {
    return {
      level: 'tinggi',
      message: 'Anda memiliki kemungkinan tinggi mengalami Ascariasis.',
      color: '#ff8800',
    };
  } else if (percentage >= 40) {
    return {
      level: 'sedang',
      message: 'Anda memiliki kemungkinan sedang mengalami Ascariasis.',
      color: '#ffbb00',
    };
  } else {
    return {
      level: 'rendah',
      message: 'Anda memiliki kemungkinan rendah mengalami Ascariasis.',
      color: '#4ecdc4',
    };
  }
}

