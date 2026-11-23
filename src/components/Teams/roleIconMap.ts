import {
  BadgeDollarSign,
  BarChart3,
  BookOpen,
  BookOpenText,
  BrainCircuit,
  Briefcase,
  BriefcaseBusiness,
  Calculator,
  CalendarClock,
  CalendarDays,
  Camera,
  ChartLine,
  ChefHat,
  Clapperboard,
  Clipboard,
  ClipboardCheck,
  ClipboardList,
  ClipboardPen,
  Code,
  Code2,
  Cog,
  Coins,
  ConciergeBell,
  Cpu,
  Database,
  Dna,
  FileCheck2,
  FilePenLine,
  FileText,
  Flag,
  Globe,
  GraduationCap,
  HandHelping,
  Handshake,
  HardHat,
  Hotel,
  House,
  IdCard,
  Lightbulb,
  LineChart,
  Megaphone,
  Monitor,
  Network,
  NotebookPen,
  Palette,
  PenTool,
  Presentation,
  ScrollText,
  ServerCog,
  Sprout,
  Target,
  TrendingUp,
  Truck,
  Users,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';

/**
 * Explicit 1-to-1 mapping from Job Role -> unique Lucide icon
 * aligned with each role's designated icon keywords.
 */
export const JOB_ROLE_ICON_MAP: Record<string, LucideIcon> = {
  // Consulting & Advisory
  'Junior Consultant': Lightbulb,
  'Consultant in Training': Presentation,
  'Senior Consultant in Training': BriefcaseBusiness,
  'Specialist Business Consultant': Target,
  'Specialist Consultant (AI and Machine Learning)': BrainCircuit,

  // Culinary & Hospitality
  'Trainer and Assessor (Commercial Cookery)': ChefHat,
  'Academic Assistant (Hospitality Management)': ConciergeBell,

  // Business Administration & Support
  'Junior Business Administrator': ClipboardList,
  'Junior Business Administrative': Clipboard,
  'Administrative Support': FileText,
  'Junior Administrative Officer': ClipboardPen,

  // Student, Course & Academic Systems
  'Student Support Officer': HandHelping,
  'Course Coordinator': CalendarDays,
  'Academic System Officer': Monitor,
  'Academic Systems Officer': Database,
  'Senior Academic Systems Officer': ServerCog,

  // Learning Support, Progress & Assessment
  'Learning Support Officer': BookOpen,
  'Learning Support Assistant': BookOpenText,
  'Administration Support Officer (Learning Support)': ScrollText,
  'Student Progress & Feedback Officer': TrendingUp,
  'Senior Student Progress & Feedback Officer': ChartLine,
  'Assessment Operations Officer': ClipboardCheck,
  'Senior Assessment Operations Officer': FileCheck2,

  // Analytics, Operations & Assignment Support
  'Junior Data Analyst': BarChart3,
  'Junior Operation Support Officer': Cog,
  'Assignment Support Coordinator (Intern)': FilePenLine,

  // Human Strategy & Leadership
  'HR Specialist': IdCard,
  'Human Strategy Generalist': Users,
  'Junior Human Strategy Generalist': UsersRound,
  'Human Strategy Coordinator': Network,
  'Team Leader': Flag,

  // Finance, Executive, Content & Sales
  'Accounting Officer': Coins,
  'Junior Accounting Officer (Intern)': Calculator,
  'Executive Assistant (Intern)': CalendarClock,
  'Material Developer': NotebookPen,
  'Junior Sales Coordinator': Handshake,

  // Specialist Business Consultants by Industry
  'Specialist Business Consultant - IT': Code2,
  'Specialist Business Consultant - Hospitality': Hotel,
  'Specialist Business Consultant - Electronics': Cpu,
  'Specialist Business Consultant - Civil Engineering': HardHat,
  'Specialist Business Consultant - Finance': BadgeDollarSign,
  'Specialist Business Consultant - Logistics': Truck,
  'Specialist Business Consultant - Biotechnology': Dna,
  'Specialist Business Consultant - Agriculture': Sprout,
  'Specialist Business Consultant - Education': GraduationCap,
  'Specialist Business Consultant - Home Science': House,
};

function normalizeExact(role: string): string {
  return (role || '')
    .toLowerCase()
    .replace(/[\u2012\u2013\u2014\u2015]/g, '-')
    .replace(/\s*&\s*/g, ' & ')
    .replace(/\s*-\s*/g, ' - ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeLoose(role: string): string {
  return normalizeExact(role)
    .replace(/[()]/g, ' ')
    .replace(/\s*-\s*/g, ' ')
    .replace(/\s+&\s+/g, ' and ')
    .replace(/\s+/g, ' ')
    .trim();
}

const EXACT_ROLE_LOOKUP: Record<string, LucideIcon> = {};
const LOOSE_ROLE_LOOKUP: Record<string, LucideIcon> = {};

for (const [roleTitle, icon] of Object.entries(JOB_ROLE_ICON_MAP)) {
  EXACT_ROLE_LOOKUP[normalizeExact(roleTitle)] = icon;
  LOOSE_ROLE_LOOKUP[normalizeLoose(roleTitle)] = icon;
}

// Punctuation / minor wording aliases from WordPress CPT & orgData records
const ROLE_ALIASES: Record<string, LucideIcon> = {
  'specialist business consultant ai and machine learning': BrainCircuit,
  'specialist business consultant electronic': Cpu,
  'junior business administrative officer': Clipboard,
  'junior operations support officer': Cog,
};

/**
 * Resolves the role-based Lucide icon for an employee position.
 * Priority:
 *  1. Strict 1-to-1 exact normalized match from JOB_ROLE_ICON_MAP
 *  2. Punctuation-normalized match (handles "-" vs "(...)" and "&" vs "and")
 *  3. Known minor wording aliases
 *  4. Keyword fallbacks for other divisions (e.g. Marketing, Media, Web)
 */
export function getRoleIcon(position: string, team?: string): LucideIcon {
  const exactKey = normalizeExact(position);
  if (exactKey && EXACT_ROLE_LOOKUP[exactKey]) {
    return EXACT_ROLE_LOOKUP[exactKey];
  }

  const looseKey = normalizeLoose(position);
  if (looseKey && LOOSE_ROLE_LOOKUP[looseKey]) {
    return LOOSE_ROLE_LOOKUP[looseKey];
  }

  if (looseKey && ROLE_ALIASES[looseKey]) {
    return ROLE_ALIASES[looseKey];
  }

  const p = exactKey;
  const t = (team || '').toLowerCase();

  // Marketing / Media / Web / Creative division fallbacks
  if (
    p.includes('media') ||
    p.includes('production') ||
    p.includes('video') ||
    p.includes('film') ||
    p.includes('movie') ||
    p.includes('editor') ||
    p.includes('motion') ||
    p.includes('animation')
  ) {
    return Clapperboard;
  }

  if (
    p.includes('web') ||
    p.includes('ui') ||
    p.includes('ux') ||
    p.includes('frontend') ||
    p.includes('front-end') ||
    p.includes('site')
  ) {
    return Globe;
  }

  if (
    p.includes('code') ||
    p.includes('dev') ||
    p.includes('engineer') ||
    p.includes('software') ||
    p.includes('tech')
  ) {
    return Code;
  }

  if (p.includes('photo') || p.includes('camera')) {
    return Camera;
  }

  if (
    p.includes('art') ||
    p.includes('design') ||
    p.includes('graphic') ||
    p.includes('creative') ||
    p.includes('illustrat')
  ) {
    return Palette;
  }

  if (p.includes('content') || p.includes('writer') || p.includes('copy')) {
    return PenTool;
  }

  if (p.includes('data') || p.includes('analyst') || p.includes('research') || p.includes('metric')) {
    return LineChart;
  }

  if (
    p.includes('market') ||
    p.includes('seo') ||
    p.includes('social') ||
    p.includes('brand') ||
    p.includes('growth') ||
    t.includes('marketing')
  ) {
    return Megaphone;
  }

  return Briefcase;
}
