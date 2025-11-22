import { HadithDetails } from "./services/geminiService";

export enum Page {
  Home = 'home',
  Learning = 'learning',
  Classification = 'classification',
  Verifier = 'verifier',
  Library = 'library',
  Request = 'request',
  Contact = 'contact',
  Search = 'search',
  Login = 'login',
  Favorites = 'favorites',
  More = 'more',
}

export interface Book {
  title: string;
  link: string;
}

export interface TopicHadith {
  arabic_text: string;
  kurdish_translation: string;
  ruling: string;
}

export enum HadithStatus {
    Sahih = "صحيح",
    Hasan = "حسن",
    Daif = "ضعيف",
    Mawdu = "موضوع"
}

export interface FavoriteItem {
  id: string;
  type: 'verifier' | 'search';
  title: string; 
  data: HadithDetails | string; 
  savedAt: string;
}

export interface ExplainedHadith {
    hadith_arabic: string;
    hadith_kurdish: string;
    ruling: string;
    explanation: string;
}

export interface Narrator {
    name: string;
    title: string;
}

export interface SanadResult {
    sanad: {
        arabic: string;
        kurdish: string;
    }[];
    matn: string;
}