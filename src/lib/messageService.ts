import { collection, getDocs, doc, setDoc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';
import { ContactMessage } from '../types';

const MESSAGES_COLLECTION = 'contact_messages';

/**
 * Saves a new contact message to Firestore and local storage.
 */
export async function submitContactMessage(message: Omit<ContactMessage, 'id' | 'createdAt'>): Promise<ContactMessage> {
  const id = 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  const createdAt = new Date().toISOString();
  
  const newMessage: ContactMessage = {
    ...message,
    id,
    createdAt
  };

  try {
    const docRef = doc(db, MESSAGES_COLLECTION, id);
    await setDoc(docRef, newMessage);
  } catch (error) {
    console.error('Error saving contact message to Firestore:', error);
  }

  // Always save to local storage backup
  try {
    const stored = localStorage.getItem('laptophub_contact_messages');
    const currentMessages: ContactMessage[] = stored ? JSON.parse(stored) : [];
    currentMessages.unshift(newMessage); // Prepend new message
    localStorage.setItem('laptophub_contact_messages', JSON.stringify(currentMessages));
  } catch (e) {
    console.error('Error saving contact message to local storage:', e);
  }

  return newMessage;
}

/**
 * Fetches all contact messages from Firestore, falling back to local storage if offline.
 */
export async function getContactMessages(): Promise<ContactMessage[]> {
  try {
    const q = query(collection(db, MESSAGES_COLLECTION), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const messages: ContactMessage[] = [];
    
    querySnapshot.forEach((docSnap) => {
      messages.push(docSnap.data() as ContactMessage);
    });

    // Sync with local storage
    localStorage.setItem('laptophub_contact_messages', JSON.stringify(messages));
    return messages;
  } catch (error) {
    console.error('Error fetching contact messages from Firestore:', error);
    
    // Fallback to local storage
    const stored = localStorage.getItem('laptophub_contact_messages');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  }
}

/**
 * Deletes a single contact message from Firestore and local storage.
 */
export async function deleteContactMessage(messageId: string): Promise<void> {
  try {
    const docRef = doc(db, MESSAGES_COLLECTION, messageId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error(`Failed to delete message ${messageId} from Firestore:`, error);
  }

  // Update local storage backup
  try {
    const stored = localStorage.getItem('laptophub_contact_messages');
    if (stored) {
      const currentMessages: ContactMessage[] = JSON.parse(stored);
      const updated = currentMessages.filter((m) => m.id !== messageId);
      localStorage.setItem('laptophub_contact_messages', JSON.stringify(updated));
    }
  } catch (e) {
    console.error('Failed to delete message from local storage:', e);
  }
}
