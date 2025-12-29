
import { FundingData, Investor } from './types';

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'mr', name: 'मराठी' }
] as const;

export const INITIAL_FUNDING_DATA: FundingData[] = [
  { year: '2019', amount: 14.5, deals: 1100 },
  { year: '2020', amount: 11.2, deals: 950 },
  { year: '2021', amount: 38.5, deals: 1600 },
  { year: '2022', amount: 25.0, deals: 1200 },
  { year: '2023', amount: 10.5, deals: 850 },
  { year: '2024', amount: 12.2, deals: 920 }
];

export const TOP_INVESTORS: Investor[] = [
  { name: 'Sequoia Capital India', focus: ['Fintech', 'SaaS', 'Consumer'], location: 'Bengaluru', stage: 'Early to Growth' },
  { name: 'Accel India', focus: ['E-commerce', 'Healthtech', 'B2B'], location: 'Bengaluru', stage: 'Seed to Series A' },
  { name: 'Blume Ventures', focus: ['Deeptech', 'Edtech'], location: 'Mumbai', stage: 'Seed' },
  { name: 'Matrix Partners', focus: ['Consumer', 'Fintech'], location: 'Mumbai', stage: 'Multi-stage' }
];
