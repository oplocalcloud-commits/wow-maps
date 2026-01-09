// Standard modular Firebase imports for version 9+ and latest @google/genai SDK
import {GoogleGenAI} from "@google/genai";
// Fixed: Ensure initializeApp is imported from the correct modular path
import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  getDocs, 
  query, 
  where, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc 
} from "firebase/firestore";
import { Category, MapEntry } from '../types';

/**
 * 🛠️ FIREBASE CONFIGURATION
 */
const firebaseConfig = {
  apiKey: "AIzaSyBhdOrBgBEPIoBofhgUuvmTNidmLgQc7eA",
  authDomain: "wow-map-b3588.firebaseapp.com",
  projectId: "wow-map-b3588",
  storageBucket: "wow-map-b3588.firebasestorage.app",
  messagingSenderId: "386018138588",
  appId: "1:386018138588:web:3bc5653ff4f5c7731e5719",
  measurementId: "G-0Z8G10MKJ8"
};

// Initialize Firebase app for use with modular Firestore
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// --- CATEGORY CRUD ---

export const fetchCategories = async (): Promise<Category[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, "categories"));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Category[];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

export const addCategory = async (data: Omit<Category, 'id'>) => {
  return await addDoc(collection(db, "categories"), data);
};

export const updateCategory = async (id: string, data: Partial<Category>) => {
  try {
    const docRef = doc(db, "categories", id);
    // Remove ID if present in data to avoid Firestore error
    const { id: _, ...updateData } = data as any;
    return await updateDoc(docRef, updateData);
  } catch (error) {
    console.error("Firebase updateCategory error:", error);
    throw error;
  }
};

export const deleteCategory = async (id: string) => {
  return await deleteDoc(doc(db, "categories", id));
};

// --- MAP CRUD ---

export const fetchAllMaps = async (): Promise<MapEntry[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, "maps"));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as MapEntry[];
  } catch (error) {
    console.error("Error fetching all maps:", error);
    return [];
  }
};

export const fetchMapsByCategory = async (catId: string): Promise<MapEntry[]> => {
  try {
    const q = query(collection(db, "maps"), where("categoryId", "==", catId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as MapEntry[];
  } catch (error) {
    console.error("Error fetching maps by category:", error);
    return [];
  }
};

export const addMap = async (data: Omit<MapEntry, 'id'>) => {
  return await addDoc(collection(db, "maps"), data);
};

export const updateMap = async (id: string, data: Partial<MapEntry>) => {
  try {
    const docRef = doc(db, "maps", id);
    // Extract only the fields we want to update to ensure a clean payload
    const { id: _, ...updateData } = data as any;
    return await updateDoc(docRef, updateData);
  } catch (error) {
    console.error("Firebase updateMap error:", error);
    throw error;
  }
};

export const deleteMap = async (id: string) => {
  return await deleteDoc(doc(db, "maps", id));
};

// --- GEN AI ---

/**
 * Uses Gemini AI to generate tactical flavor text for map entries.
 */
export const generateMapIntel = async (mapTitle: string, description: string): Promise<string> => {
  try {
    // Initialize AI client right before making an API call to ensure it always uses the most up-to-date API key.
    const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
    // Correctly using ai.models.generateContent with model name and prompt string.
    // 'gemini-3-flash-preview' is ideal for basic text generation tasks.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Process tactical map intelligence for: ${mapTitle}. Original description: ${description}`,
      config: {
        systemInstruction: 'You are a tactical military AI. Generate a concise, high-tech, slightly futuristic summary for Fortnite players. Keep it under 100 words.',
      },
    });
    // Access the .text property directly from GenerateContentResponse as per guidelines.
    const text = response.text;
    return text || description;
  } catch (error) {
    console.error("Gemini Intel generation failed:", error);
    return description;
  }
};