import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import { ContactDetails } from '../types';

export const DEFAULT_CONTACT_DETAILS: ContactDetails = {
  storeName: 'LaptopHub Store',
  subtitle: 'Authorized High-End Notebook Distributor',
  phone1: '+1 (800) 555-NOTE',
  phone2: '+1 (555) 123-4567',
  email1: 'enquiries@laptophub.store',
  email2: 'sales@laptophub.store',
  addressLine1: '100 Silicon Highway, Suite 400',
  addressLine2: 'Tech District, San Francisco, CA 94105',
  hoursLine1: 'Monday – Friday: 09:00 - 18:00',
  hoursLine2: 'Saturday: 10:00 - 15:00 • Sunday: Closed',
  whatsappUrl: 'https://wa.me/971568519225',
instagramUrl: 'https://www.instagram.com/computer_shop_online?igsh=MXUxc3ZvN25tNHU0dw%3D%3D&utm_source=qr'
};


export async function getContactDetails(): Promise<ContactDetails> {
  try {
    const docRef = doc(db, 'settings', 'contact');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { ...DEFAULT_CONTACT_DETAILS, ...docSnap.data() } as ContactDetails;
    } else {
      // Seed default details
      await setDoc(docRef, DEFAULT_CONTACT_DETAILS);
      return DEFAULT_CONTACT_DETAILS;
    }
  } catch (error) {
    console.error('Error fetching contact details from Firestore:', error);
    // Fallback to local storage if available
    const stored = localStorage.getItem('laptophub_contact_details');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return DEFAULT_CONTACT_DETAILS;
      }
    }
    return DEFAULT_CONTACT_DETAILS;
  }
}

export async function saveContactDetails(details: ContactDetails): Promise<void> {
  try {
    const docRef = doc(db, 'settings', 'contact');
    await setDoc(docRef, details);
    localStorage.setItem('laptophub_contact_details', JSON.stringify(details));
  } catch (error) {
    console.error('Error saving contact details to Firestore:', error);
    localStorage.setItem('laptophub_contact_details', JSON.stringify(details));
  }
}
