/**
 * Data gejala Ascariasis dengan nilai MB (Measure of Belief) dan MD (Measure of Disbelief)
 * dari pakar untuk perhitungan Certainty Factor
 */

export interface Symptom {
  id: string;
  name: string;
  mb: number; // Measure of Belief (0.0 - 1.0)
  md: number; // Measure of Disbelief (0.0 - 1.0)
}

export const SYMPTOMS: Symptom[] = [
  {
    id: 'sakit_perut',
    name: 'Sakit perut',
    mb: 0.8,
    md: 0.1,
  },
  {
    id: 'mual',
    name: 'Mual',
    mb: 0.7,
    md: 0.2,
  },
  {
    id: 'muntah',
    name: 'Muntah',
    mb: 0.7,
    md: 0.2,
  },
  {
    id: 'berat_badan_turun',
    name: 'Berat badan turun',
    mb: 0.8,
    md: 0.1,
  },
  {
    id: 'nafsu_makan_menurun',
    name: 'Nafsu makan menurun',
    mb: 0.7,
    md: 0.2,
  },
  {
    id: 'perut_kembung',
    name: 'Perut kembung',
    mb: 0.7,
    md: 0.2,
  },
  {
    id: 'diare',
    name: 'Diare',
    mb: 0.6,
    md: 0.3,
  },
  {
    id: 'batuk',
    name: 'Batuk (migrasi larva)',
    mb: 0.9,
    md: 0.05,
  },
  {
    id: 'lemas',
    name: 'Lemas',
    mb: 0.6,
    md: 0.3,
  },
  {
    id: 'demam_ringan',
    name: 'Demam ringan',
    mb: 0.5,
    md: 0.4,
  },
  {
    id: 'cacing_feses',
    name: 'Cacing terlihat di feses',
    mb: 0.95,
    md: 0.02,
  },
  {
    id: 'gangguan_tidur',
    name: 'Gangguan tidur / gelisah',
    mb: 0.6,
    md: 0.3,
  },
];

