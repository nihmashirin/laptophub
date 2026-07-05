
import React, { useState, useEffect } from 'react';
import { Laptop, ContactDetails, Category, ContactMessage } from '../types';
import { Plus, Edit2, Trash2, RotateCcw, X, Check, Eye, AlertTriangle, Sparkles, Image as ImageIcon, Lock, Unlock, LogOut, Key, Database, Upload, Download, Mail, SlidersHorizontal, MessageSquare, User } from 'lucide-react';
import { getContactMessages, deleteContactMessage } from '../lib/messageService';

interface AdminPanelProps {
  laptops: Laptop[];
  categories: Category[];
  onAddProduct: (laptop: Laptop) => void;
  onUpdateProduct: (laptop: Laptop) => void;
  onDeleteProduct: (laptopId: string) => void;
  onResetToDefaults: () => void;
  onBulkImport?: (importedLaptops: Laptop[]) => void;
  contactDetails: ContactDetails;
  onUpdateContactDetails: (details: ContactDetails) => Promise<void>;
  onAddCategory: (category: Category) => Promise<void>;
  onUpdateCategory: (category: Category) => Promise<void>;
  onDeleteCategory: (categoryId: string) => Promise<void>;
}

// Preset high quality images for admin to easily select instead of typing long URLs
const IMAGE_PRESETS = [
  { name: 'Gaming Laptop Glow', url: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80' },
  { name: 'Sleek Laptop Desk', url: 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=800&q=80' },
  { name: 'College/Student Desk', url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80' },
  { name: 'Dark MacBook Look', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80' },
  { name: 'Silver Business Workspace', url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80' },
  { name: 'Ultimate RGB Station', url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80' }
];

export default function AdminPanel({
  laptops,
  categories,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetToDefaults,
  onBulkImport,
  contactDetails,
  onUpdateContactDetails,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory
}: AdminPanelProps) {
  const [currentPassword, setCurrentPassword] = useState(() => {
    return localStorage.getItem('laptophub_admin_password') || 'admin';
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('laptophub_admin_authenticated') === 'true';
  });
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Change Password Modal State
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [oldPasswordInput, setOldPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [changePasswordError, setChangePasswordError] = useState('');
  const [changePasswordSuccess, setChangePasswordSuccess] = useState('');

  // Local Storage Database Management state
  const [isDbManagerOpen, setIsDbManagerOpen] = useState(false);
  const [importJsonInput, setImportJsonInput] = useState('');
  const [dbOperationError, setDbOperationError] = useState('');
  const [dbOperationSuccess, setDbOperationSuccess] = useState('');

  // Edit Contact Details modal state
  const [isEditContactOpen, setIsEditContactOpen] = useState(false);
  const [contactStoreName, setContactStoreName] = useState('');
  const [contactSubtitle, setContactSubtitle] = useState('');
  const [contactPhone1, setContactPhone1] = useState('');
  const [contactPhone2, setContactPhone2] = useState('');
  const [contactEmail1, setContactEmail1] = useState('');
  const [contactEmail2, setContactEmail2] = useState('');
  const [contactAddressLine1, setContactAddressLine1] = useState('');
  const [contactAddressLine2, setContactAddressLine2] = useState('');
  const [contactHoursLine1, setContactHoursLine1] = useState('');
  const [contactHoursLine2, setContactHoursLine2] = useState('');
  const [contactWhatsappUrl, setContactWhatsappUrl] = useState('');
  const [contactInstagramUrl, setContactInstagramUrl] = useState('');
  const [contactSuccessMessage, setContactSuccessMessage] = useState('');
  const [contactErrorMessage, setContactErrorMessage] = useState('');
  const [contactIsSubmitting, setContactIsSubmitting] = useState(false);

  // Customer messages management state
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  // Load messages initially
  useEffect(() => {
    async function loadMessages() {
      try {
        const fetched = await getContactMessages();
        setMessages(fetched);
      } catch (e) {
        console.error('Failed to load messages on mount:', e);
      }
    }
    loadMessages();
  }, []);

  const openMessagesModal = async () => {
    setIsMessagesOpen(true);
    setIsLoadingMessages(true);
    try {
      const fetched = await getContactMessages();
      setMessages(fetched);
    } catch (e) {
      console.error('Failed to load messages:', e);
    } finally {
      setIsLoadingMessages(false);
    }
  };

  const handleDeleteMessage = async (msgId: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this customer message?')) {
      return;
    }
    try {
      await deleteContactMessage(msgId);
      setMessages((prev) => prev.filter((m) => m.id !== msgId));
    } catch (err) {
      console.error('Failed to delete message:', err);
    }
  };

  const openEditContactModal = () => {
    setContactStoreName(contactDetails?.storeName || '');
    setContactSubtitle(contactDetails?.subtitle || '');
    setContactPhone1(contactDetails?.phone1 || '');
    setContactPhone2(contactDetails?.phone2 || '');
    setContactEmail1(contactDetails?.email1 || '');
    setContactEmail2(contactDetails?.email2 || '');
    setContactAddressLine1(contactDetails?.addressLine1 || '');
    setContactAddressLine2(contactDetails?.addressLine2 || '');
    setContactHoursLine1(contactDetails?.hoursLine1 || '');
    setContactHoursLine2(contactDetails?.hoursLine2 || '');
    setContactWhatsappUrl(contactDetails?.whatsappUrl || '');
    setContactInstagramUrl(contactDetails?.instagramUrl || '');
    setContactSuccessMessage('');
    setContactErrorMessage('');
    setIsEditContactOpen(true);
  };

  const handleUpdateContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactIsSubmitting(true);
    setContactSuccessMessage('');
    setContactErrorMessage('');

    const updatedDetails: ContactDetails = {
      storeName: contactStoreName,
      subtitle: contactSubtitle,
      phone1: contactPhone1,
      phone2: contactPhone2,
      email1: contactEmail1,
      email2: contactEmail2,
      addressLine1: contactAddressLine1,
      addressLine2: contactAddressLine2,
      hoursLine1: contactHoursLine1,
      hoursLine2: contactHoursLine2,
      whatsappUrl: contactWhatsappUrl,
      instagramUrl: contactInstagramUrl
    };

    try {
      await onUpdateContactDetails(updatedDetails);
      setContactSuccessMessage('Store Contact Details updated and synchronized to Firestore successfully!');
      setTimeout(() => {
        setIsEditContactOpen(false);
        setContactSuccessMessage('');
      }, 2000);
    } catch (err) {
      setContactErrorMessage('Failed to save store contact details. Please try again.');
    } finally {
      setContactIsSubmitting(false);
    }
  };

  // Category Manager State
  const [isCategoryManagerOpen, setIsCategoryManagerOpen] = useState(false);
  const [categoryFormMode, setCategoryFormMode] = useState<'add' | 'edit'>('add');
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [categoryInputId, setCategoryInputId] = useState('');
  const [categoryInputName, setCategoryInputName] = useState('');
  const [categoryInputDescription, setCategoryInputDescription] = useState('');
  const [categoryInputImageUrl, setCategoryInputImageUrl] = useState('');
  const [categoryOperationSuccess, setCategoryOperationSuccess] = useState('');
  const [categoryOperationError, setCategoryOperationError] = useState('');
  const [categoryIsSubmitting, setCategoryIsSubmitting] = useState(false);

  const resetCategoryForm = () => {
    setCategoryInputId('');
    setCategoryInputName('');
    setCategoryInputDescription('');
    setCategoryInputImageUrl('');
    setCategoryFormMode('add');
    setEditingCategoryId(null);
  };

  const handleEditCategoryClick = (cat: Category) => {
    setCategoryFormMode('edit');
    setEditingCategoryId(cat.id);
    setCategoryInputId(cat.id);
    setCategoryInputName(cat.name);
    setCategoryInputDescription(cat.description);
    setCategoryInputImageUrl(cat.imageUrl || '');
    setCategoryOperationError('');
    setCategoryOperationSuccess('');
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCategoryIsSubmitting(true);
    setCategoryOperationSuccess('');
    setCategoryOperationError('');

    if (!categoryInputId.trim() || !categoryInputName.trim() || !categoryInputDescription.trim()) {
      setCategoryOperationError('All fields (except Image URL) are required.');
      setCategoryIsSubmitting(false);
      return;
    }

    const targetId = categoryInputId.trim();

    // If adding, make sure ID doesn't conflict
    if (categoryFormMode === 'add') {
      const exists = categories.some(c => c.id.toLowerCase() === targetId.toLowerCase());
      if (exists) {
        setCategoryOperationError(`A category with ID "${targetId}" already exists. Please choose a different unique ID.`);
        setCategoryIsSubmitting(false);
        return;
      }
    }

    const payload: Category = {
      id: targetId,
      name: categoryInputName.trim(),
      description: categoryInputDescription.trim(),
      imageUrl: categoryInputImageUrl.trim() || 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=600&q=80'
    };

    try {
      if (categoryFormMode === 'add') {
        await onAddCategory(payload);
        setCategoryOperationSuccess(`Category "${payload.name}" created successfully!`);
      } else {
        await onUpdateCategory(payload);
        setCategoryOperationSuccess(`Category "${payload.name}" updated successfully!`);
      }
      resetCategoryForm();
    } catch (err) {
      setCategoryOperationError('Failed to save category. Please try again.');
    } finally {
      setCategoryIsSubmitting(false);
    }
  };

  const handleDeleteCategoryClick = async (catId: string) => {
    setCategoryOperationSuccess('');
    setCategoryOperationError('');

    const assignedCount = laptops.filter(l => l.category === catId).length;
    if (assignedCount > 0) {
      setCategoryOperationError(`Cannot delete category "${catId}". There are currently ${assignedCount} laptops assigned to it. Please reassign or delete those laptops first.`);
      return;
    }

    if (!window.confirm(`Are you sure you want to delete the category "${catId}"? This action cannot be undone.`)) {
      return;
    }

    try {
      setCategoryIsSubmitting(true);
      await onDeleteCategory(catId);
      setCategoryOperationSuccess(`Category "${catId}" deleted successfully.`);
      resetCategoryForm();
    } catch (err) {
      setCategoryOperationError(`Failed to delete category: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setCategoryIsSubmitting(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    sessionStorage.setItem('laptophub_admin_authenticated', 'true');
    setLoginError('');
  };

  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChangePasswordError('');
    setChangePasswordSuccess('');

    if (oldPasswordInput !== currentPassword) {
      setChangePasswordError('Incorrect current password.');
      return;
    }

    if (newPasswordInput.length < 4) {
      setChangePasswordError('New password must be at least 4 characters long.');
      return;
    }

    if (newPasswordInput !== confirmPasswordInput) {
      setChangePasswordError('New passwords do not match.');
      return;
    }

    // Save and commit
    localStorage.setItem('laptophub_admin_password', newPasswordInput);
    setCurrentPassword(newPasswordInput);
    setChangePasswordSuccess('Password updated successfully!');
    setOldPasswordInput('');
    setNewPasswordInput('');
    setConfirmPasswordInput('');

    setTimeout(() => {
      setIsChangePasswordOpen(false);
      setChangePasswordSuccess('');
    }, 1800);
  };

  const handleExportData = () => {
    try {
      const dataStr = JSON.stringify(laptops, null, 2);
      navigator.clipboard.writeText(dataStr);
      setDbOperationSuccess('Database copied to clipboard successfully!');
      setDbOperationError('');
      setTimeout(() => setDbOperationSuccess(''), 3000);
    } catch (err) {
      setDbOperationError('Failed to copy database.');
    }
  };

  const handleDownloadBackup = () => {
    try {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(laptops, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `laptophub_database_backup_${new Date().toISOString().slice(0,10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      setDbOperationSuccess('Database backup file downloaded!');
      setDbOperationError('');
      setTimeout(() => setDbOperationSuccess(''), 3000);
    } catch (err) {
      setDbOperationError('Failed to download backup file.');
    }
  };

  const handleImportSubmit = (e: React.FormEvent, mergeMode: boolean) => {
    e.preventDefault();
    setDbOperationError('');
    setDbOperationSuccess('');

    if (!importJsonInput.trim()) {
      setDbOperationError('Please enter valid JSON text.');
      return;
    }

    try {
      const parsed = JSON.parse(importJsonInput);
      if (!Array.isArray(parsed)) {
        setDbOperationError('The root structure of your JSON must be an array of products.');
        return;
      }

      // Validate objects
      const validatedList: Laptop[] = [];
      for (let i = 0; i < parsed.length; i++) {
        const item = parsed[i];
        if (!item.name || !item.brand || !item.category || typeof item.price !== 'number') {
          setDbOperationError(`Item at index ${i} is missing required fields (name, brand, category, or numeric price).`);
          return;
        }
        
        // Construct clean validated object
        const laptopObj: Laptop = {
          id: item.id ? String(item.id) : `imported_${Date.now()}_${i}`,
          name: String(item.name),
          brand: String(item.brand),
          category: (['Gaming Laptop', 'MacBook', 'Business Laptop', 'Student Laptop'].includes(item.category)
            ? item.category
            : 'Business Laptop') as 'Gaming Laptop' | 'MacBook' | 'Business Laptop' | 'Student Laptop',
          price: Number(item.price),
          originalPrice: item.originalPrice ? Number(item.originalPrice) : undefined,
          imageUrl: item.imageUrl ? String(item.imageUrl) : 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=800&q=80',
          description: item.description ? String(item.description) : 'No description provided.',
          specs: {
            processor: item.specs?.processor ? String(item.specs.processor) : 'Intel Core / AMD',
            ram: item.specs?.ram ? String(item.specs.ram) : '16GB',
            storage: item.specs?.storage ? String(item.specs.storage) : '512GB SSD',
            graphics: item.specs?.graphics ? String(item.specs.graphics) : 'Integrated Graphics',
            screen: item.specs?.screen ? String(item.specs.screen) : '14" Display'
          },
          isNewArrival: Boolean(item.isNewArrival)
        };
        validatedList.push(laptopObj);
      }

      if (validatedList.length === 0) {
        setDbOperationError('The imported list is empty.');
        return;
      }

      let finalInventory: Laptop[] = [];
      if (mergeMode) {
        // Merge without duplicate IDs
        const existingIds = new Set(laptops.map(l => l.id));
        const nonDuplicates = validatedList.filter(l => !existingIds.has(l.id));
        finalInventory = [...laptops, ...nonDuplicates];
        setDbOperationSuccess(`Merged ${nonDuplicates.length} new records into active database!`);
      } else {
        finalInventory = validatedList;
        setDbOperationSuccess(`Replaced database with ${validatedList.length} imported records!`);
      }

      if (onBulkImport) {
        onBulkImport(finalInventory);
      }
      setImportJsonInput('');
      setTimeout(() => {
        setIsDbManagerOpen(false);
        setDbOperationSuccess('');
      }, 2000);

    } catch (err: any) {
      setDbOperationError(`Invalid JSON format: ${err?.message || 'Check syntax'}`);
    }
  };

  const handleSeedMockData = () => {
    // Generate some interesting mock data
    const mockRigs: Laptop[] = [
      {
        id: `seeded_${Date.now()}_1`,
        name: 'Asus ZenBook Duo OLED',
        brand: 'Asus',
        category: 'Business Laptop',
        price: 8499,
        originalPrice: 9299,
        imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
        description: 'Dual screen revolution. The ZenBook Duo packs twin high-resolution 14" OLED touchscreen displays for unparalleled multitasking efficiency.',
        specs: {
          processor: 'Intel Core Ultra 9 185H',
          ram: '32GB LPDDR5X',
          storage: '2TB NVMe SSD',
          graphics: 'Intel Arc Graphics',
          screen: 'Twin 14" 3K 120Hz OLED Touch'
        },
        isNewArrival: true
      },
      {
        id: `seeded_${Date.now()}_2`,
        name: 'GIGABYTE AORUS 16X',
        brand: 'Gigabyte',
        category: 'Gaming Laptop',
        price: 6499,
        originalPrice: 7199,
        imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
        description: 'Featuring AI-powered hardware acceleration, NVIDIA RTX 4070, and a stunning 165Hz QHD display, the AORUS 16X handles extreme gaming workloads seamlessly.',
        specs: {
          processor: 'Intel Core i7-14650HX',
          ram: '16GB DDR5',
          storage: '1TB Gen 4 SSD',
          graphics: 'NVIDIA GeForce RTX 4070 8GB',
          screen: '16" QHD+ (2560x1600) 165Hz'
        },
        isNewArrival: false
      },
      {
        id: `seeded_${Date.now()}_3`,
        name: 'Acer Swift Go 14',
        brand: 'Acer',
        category: 'Student Laptop',
        price: 2499,
        originalPrice: 2899,
        imageUrl: 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=800&q=80',
        description: 'A thin, lightweight everyday performer featuring a stunning 2.8K OLED screen and fast AMD Ryzen speed for dynamic multitasking.',
        specs: {
          processor: 'AMD Ryzen 5 7640U',
          ram: '16GB LPDDR5X',
          storage: '512GB PCIe SSD',
          graphics: 'AMD Radeon 760M',
          screen: '14" 2.8K (2880 x 1800) OLED 90Hz'
        },
        isNewArrival: true
      }
    ];

    const updated = [...laptops, ...mockRigs];
    if (onBulkImport) {
      onBulkImport(updated);
    }
    setDbOperationSuccess(`Seeded ${mockRigs.length} premium products directly into the database!`);
    setTimeout(() => setDbOperationSuccess(''), 3000);
  };

  if (!isLoggedIn) {
    return (
      <div id="admin-login-page" className="mx-auto max-w-md px-4 py-16 animate-fade-in text-center">
        <div className="bg-[#0D1220] border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="flex flex-col items-center space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 shadow-lg shadow-indigo-500/5">
              <Unlock className="h-6 w-6" />
            </div>
            <div className="text-center">
              <h2 className="font-display text-2xl font-black text-white">Admin Control Authorization</h2>
              <p className="font-sans text-xs text-slate-400 mt-1">Authorized store management session</p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            {loginError && (
              <div className="bg-rose-950/40 border border-rose-900/30 text-rose-400 rounded-xl p-3 text-xs text-left flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="text-left">
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Username</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  placeholder="Enter admin username"
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] pl-10 pr-4 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="text-left">
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] pl-10 pr-4 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center space-x-1.5 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-950/40 transition-all cursor-pointer active:scale-95 mt-2"
            >
              <span>Unlock Admin Dashboard</span>
            </button>
          </form>
        </div>
      </div>
    );
  }
  
  // Form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [editingLaptopId, setEditingLaptopId] = useState<string | null>(null);

  // Individual field states
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<Laptop['category']>('Gaming Laptop');
  const [price, setPrice] = useState(3999);
  const [originalPrice, setOriginalPrice] = useState<number | undefined>(undefined);
  const [imageUrl, setImageUrl] = useState(IMAGE_PRESETS[0].url);
  const [description, setDescription] = useState('');
  const [isNewArrival, setIsNewArrival] = useState(false);

  // Spec fields
  const [processor, setProcessor] = useState('Intel Core i7-13700H');
  const [ram, setRam] = useState('16GB DDR5');
  const [storage, setStorage] = useState('1TB NVMe SSD');
  const [graphics, setGraphics] = useState('NVIDIA RTX 4060 8GB');
  const [screen, setScreen] = useState('15.6" FHD 144Hz IPS');

  // Confirmation state for deletes
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Filter products inside admin view
  const filteredLaptops = laptops.filter((laptop) => {
    const matchesCategory = selectedCategory === 'All' || laptop.category === selectedCategory;
    const matchesSearch = laptop.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          laptop.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenAdd = () => {
    setFormMode('add');
    setEditingLaptopId(null);
    setName('');
    setBrand('');
    setCategory('Gaming Laptop');
    setPrice(3999);
    setOriginalPrice(4499);
    setImageUrl(IMAGE_PRESETS[0].url);
    setDescription('Enter premium high fidelity specifications description here.');
    setProcessor('Intel Core i7-13700H');
    setRam('16GB DDR5');
    setStorage('1TB NVMe SSD');
    setGraphics('NVIDIA RTX 4060 8GB');
    setScreen('15.6" QHD 165Hz IPS');
    setIsNewArrival(true);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (laptop: Laptop) => {
    setFormMode('edit');
    setEditingLaptopId(laptop.id);
    setName(laptop.name);
    setBrand(laptop.brand);
    setCategory(laptop.category);
    setPrice(laptop.price);
    setOriginalPrice(laptop.originalPrice);
    setImageUrl(laptop.imageUrl);
    setDescription(laptop.description);
    setProcessor(laptop.specs.processor);
    setRam(laptop.specs.ram);
    setStorage(laptop.specs.storage);
    setGraphics(laptop.specs.graphics);
    setScreen(laptop.specs.screen);
    setIsNewArrival(!!laptop.isNewArrival);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return;

    const laptopPayload: Laptop = {
      id: formMode === 'edit' && editingLaptopId ? editingLaptopId : String(Date.now()),
      name: name.trim(),
      brand: brand.trim() || 'Generic',
      category,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=800&q=80',
      description: description.trim() || 'High performance notebook matching your daily workloads.',
      specs: {
        processor: processor.trim() || 'Intel Core / AMD Ryzen',
        ram: ram.trim() || '16GB DDR5',
        storage: storage.trim() || '512GB SSD',
        graphics: graphics.trim() || 'Integrated Graphics',
        screen: screen.trim() || '14" IPS Standard Display'
      },
      isNewArrival
    };

    if (formMode === 'add') {
      onAddProduct(laptopPayload);
    } else {
      onUpdateProduct(laptopPayload);
    }

    setIsFormOpen(false);
  };

  const triggerDelete = (id: string) => {
    if (confirmDeleteId === id) {
      onDeleteProduct(id);
      setConfirmDeleteId(null);
    } else {
      setConfirmDeleteId(id);
      setTimeout(() => setConfirmDeleteId(null), 4000); // Reset confirmation if idle
    }
  };

  return (
    <div id="admin-management-page" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      
      {/* Admin Title Block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800/80 pb-6 mb-8 gap-4">
        <div className="text-left">
          <div className="flex items-center space-x-2">
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-500 animate-pulse"></span>
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest font-sans">LaptopHub Authorized</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white mt-1">
            Store Product Manager
          </h1>
          <p className="mt-1 font-sans text-xs text-slate-400">
            Secure admin controls to add, update, and delete active inventory items.
          </p>
        </div>

        <div className="flex items-center space-x-3 self-start sm:self-center shrink-0">
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-950/40 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Laptop</span>
          </button>
          
          <button
            onClick={() => {
              setIsLoggedIn(false);
              sessionStorage.removeItem('laptophub_admin_authenticated');
            }}
            className="inline-flex items-center space-x-1 px-4 py-2.5 rounded-xl border border-slate-800 text-slate-400 bg-slate-900 hover:bg-slate-850 hover:text-white font-semibold text-xs transition-colors cursor-pointer"
            title="Log Out Admin Session"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Administrative Control Dashboard Bento Box */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        
        {/* Customer Messages */}
        <button
          onClick={openMessagesModal}
          className="relative flex flex-col items-center justify-center p-4 rounded-2xl border border-teal-900/40 text-teal-400 bg-teal-950/10 hover:bg-teal-950/35 hover:border-teal-500/40 transition-all text-center cursor-pointer min-h-[96px] group"
          title="View Submitted Customer Messages"
        >
          <div className="relative mb-1">
            <MessageSquare className="h-5 w-5 mx-auto transition-transform group-hover:scale-110" />
            {messages.length > 0 && (
              <span className="absolute -top-1.5 -right-2 h-4.5 w-4.5 bg-teal-500 rounded-full flex items-center justify-center text-[9px] font-bold text-slate-950 animate-pulse border border-slate-950">
                {messages.length}
              </span>
            )}
          </div>
          <span className="font-display font-bold text-xs text-slate-200 mt-1">Customer Messages</span>
          <span className="text-[9px] text-slate-400 font-sans mt-0.5">View user inquiries</span>
        </button>

        {/* Manage Categories */}
        <button
          onClick={() => {
            resetCategoryForm();
            setIsCategoryManagerOpen(true);
          }}
          className="flex flex-col items-center justify-center p-4 rounded-2xl border border-purple-900/40 text-purple-400 bg-purple-950/10 hover:bg-purple-950/35 hover:border-purple-500/40 transition-all text-center cursor-pointer min-h-[96px] group"
          title="Manage Laptop Categories"
        >
          <SlidersHorizontal className="h-5 w-5 mb-1 transition-transform group-hover:scale-110" />
          <span className="font-display font-bold text-xs text-slate-200 mt-1">Manage Categories</span>
          <span className="text-[9px] text-slate-400 font-sans mt-0.5">Edit store filtering</span>
        </button>

        {/* Edit Contact Info */}
        <button
          onClick={openEditContactModal}
          className="flex flex-col items-center justify-center p-4 rounded-2xl border border-amber-900/40 text-amber-400 bg-amber-950/10 hover:bg-amber-950/35 hover:border-amber-500/40 transition-all text-center cursor-pointer min-h-[96px] group"
          title="Edit Store Contact & Socials"
        >
          <Mail className="h-5 w-5 mb-1 transition-transform group-hover:scale-110" />
          <span className="font-display font-bold text-xs text-slate-200 mt-1">Edit Contact Info</span>
          <span className="text-[9px] text-slate-400 font-sans mt-0.5">Store phone, email, map</span>
        </button>

        {/* Change Admin Password */}
        <button
          onClick={() => setIsChangePasswordOpen(true)}
          className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-800 text-slate-400 bg-slate-900/20 hover:bg-slate-850 hover:border-slate-700 transition-all text-center cursor-pointer min-h-[96px] group"
          title="Change Admin Password"
        >
          <Key className="h-5 w-5 mb-1 transition-transform group-hover:scale-110" />
          <span className="font-display font-bold text-xs text-slate-200 mt-1">Change Password</span>
          <span className="text-[9px] text-slate-400 font-sans mt-0.5">Security credentials</span>
        </button>

        {/* Database Tools */}
        <button
          onClick={() => setIsDbManagerOpen(true)}
          className="flex flex-col items-center justify-center p-4 rounded-2xl border border-indigo-900/40 text-indigo-400 bg-indigo-950/10 hover:bg-indigo-950/35 hover:border-indigo-500/40 transition-all text-center cursor-pointer min-h-[96px] group"
          title="Manage Database Catalog"
        >
          <Database className="h-5 w-5 mb-1 transition-transform group-hover:scale-110" />
          <span className="font-display font-bold text-xs text-slate-200 mt-1">Database Tools</span>
          <span className="text-[9px] text-slate-400 font-sans mt-0.5">JSON import & export</span>
        </button>

        {/* Reset Laptops Catalog */}
        <button
          onClick={onResetToDefaults}
          className="flex flex-col items-center justify-center p-4 rounded-2xl border border-rose-950/40 text-rose-400 bg-rose-950/10 hover:bg-rose-950/35 hover:border-rose-500/40 transition-all text-center cursor-pointer min-h-[96px] group"
          title="Restore catalog to original defaults"
        >
          <RotateCcw className="h-5 w-5 mb-1 transition-transform group-hover:scale-110" />
          <span className="font-display font-bold text-xs text-slate-200 mt-1">Reset Catalog</span>
          <span className="text-[9px] text-slate-400 font-sans mt-0.5">Revert to default data</span>
        </button>
      </div>

      {/* Internal Filter & Inventory controls */}
      <div className="bg-[#0D1220] border border-slate-800/80 rounded-3xl p-5 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-800/80 pb-5">
          <h3 className="font-display font-extrabold text-white text-sm">Product Inventory ({filteredLaptops.length})</h3>
          
          <div className="flex flex-col sm:flex-row gap-2.5">
            {/* Search */}
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by name..."
              className="rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            {/* Category dropdown */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Inventory List (Grid layout optimized for details showing) */}
        {filteredLaptops.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-800/60 text-left font-sans text-xs text-slate-400">
              <thead>
                <tr className="bg-slate-950/45 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th scope="col" className="px-4 py-3">Thumbnail</th>
                  <th scope="col" className="px-4 py-3">Product Name</th>
                  <th scope="col" className="px-4 py-3">Category</th>
                  <th scope="col" className="px-4 py-3">Technical Specs</th>
                  <th scope="col" className="px-4 py-3 text-right">Price Value</th>
                  <th scope="col" className="px-4 py-3 text-center">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 bg-transparent">
                {filteredLaptops.map((laptop) => (
                  <tr key={laptop.id} className="hover:bg-slate-950/30 transition-colors">
                    {/* Thumbnail */}
                    <td className="whitespace-nowrap px-4 py-3">
                      <img
                        src={laptop.imageUrl}
                        alt={laptop.name}
                        className="h-10 w-16 object-cover rounded border border-slate-800 shadow-sm brightness-90"
                      />
                    </td>
                    
                    {/* Brand & Name */}
                    <td className="px-4 py-3 text-left">
                      <div className="font-bold text-white leading-tight">
                        {laptop.name}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Brand: {laptop.brand} {laptop.isNewArrival && '• New Arrival'}
                      </div>
                    </td>

                    {/* Category */}
                    <td className="whitespace-nowrap px-4 py-3 text-left">
                      <span className="rounded-md bg-indigo-950/40 border border-indigo-900/30 px-2 py-0.5 text-[10px] font-semibold text-indigo-400">
                        {laptop.category}
                      </span>
                    </td>

                    {/* Quick spec checklist */}
                    <td className="px-4 py-3 max-w-xs truncate text-left">
                      <div className="text-slate-200 font-medium truncate">{laptop.specs.processor}</div>
                      <div className="text-[10px] text-slate-500 truncate">{laptop.specs.storage} / {laptop.specs.ram}</div>
                    </td>

                    {/* Price with old price crossed */}
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <div className="font-bold text-amber-400">AED {laptop.price.toLocaleString()}</div>
                      {laptop.originalPrice && (
                        <div className="text-[10px] text-slate-500 line-through">
                          AED {laptop.originalPrice.toLocaleString()}
                        </div>
                      )}
                    </td>

                    {/* Edit and Delete operations */}
                    <td className="whitespace-nowrap px-4 py-3 text-center">
                      <div className="flex items-center justify-center space-x-1.5">
                        <button
                          onClick={() => handleOpenEdit(laptop)}
                          className="p-1.5 rounded-lg border border-slate-800 hover:border-indigo-500 text-slate-400 hover:text-white hover:bg-indigo-950/30 transition-all cursor-pointer"
                          title="Edit Laptop Details"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        
                        <button
                          onClick={() => triggerDelete(laptop.id)}
                          className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                            confirmDeleteId === laptop.id
                              ? 'bg-rose-600 text-white border-rose-600 hover:bg-rose-700'
                              : 'border-slate-800 hover:border-rose-500 text-slate-500 hover:text-rose-400 hover:bg-rose-950/20'
                          }`}
                          title="Delete Product"
                        >
                          {confirmDeleteId === laptop.id ? (
                            <span className="text-[10px] font-bold px-1 animate-pulse">Confirm</span>
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <AlertTriangle className="mx-auto h-10 w-10 text-amber-500 mb-3" />
            <h4 className="font-display font-extrabold text-white">No inventory products match criteria</h4>
            <p className="font-sans text-xs text-slate-500 mt-1">Try resetting search filter or adding a new laptop.</p>
          </div>
        )}
      </div>

      {/* Form Dialog Modal for Adding and Editing Products */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#0D1220] rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 max-h-[90vh] overflow-y-auto my-8">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div className="text-left">
                <h2 className="font-display font-extrabold text-white text-lg">
                  {formMode === 'add' ? 'Add New Product Inventory' : 'Update Existing Laptop Details'}
                </h2>
                <p className="font-sans text-[10px] text-slate-500">Specify laptop metrics, pricing, image and processor specs</p>
              </div>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-900 text-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Product Basic Info Section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Laptop Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Zenbook Pro 14 Duo"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Brand Name (Optional)</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Asus, Apple, Dell"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                 <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Category Segment</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center space-x-2.5 pt-6 pl-1">
                  <input
                    type="checkbox"
                    id="isNewArrivalCheck"
                    checked={isNewArrival}
                    onChange={(e) => setIsNewArrival(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-800 text-indigo-600 focus:ring-indigo-500 bg-[#060814]"
                  />
                  <label htmlFor="isNewArrivalCheck" className="font-sans text-xs font-semibold text-slate-300 cursor-pointer flex items-center space-x-1">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                    <span>Highlight as "New Arrival"</span>
                  </label>
                </div>
              </div>

              {/* Pricing section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Sale Price (AED)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    placeholder="e.g. 5999"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Original Retail Price (AED - Optional)</label>
                  <input
                    type="number"
                    min="1"
                    value={originalPrice || ''}
                    onChange={(e) => setOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                    placeholder="e.g. 6599"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Image selection and preset block */}
              <div className="pt-2 text-left bg-slate-950/40 border border-slate-900/60 rounded-2xl p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Product Image Configuration</label>
                  {imageUrl && (
                    <button
                      type="button"
                      onClick={() => setImageUrl('')}
                      className="inline-flex items-center space-x-1 text-[10px] font-bold text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                      <span>Remove Image</span>
                    </button>
                  )}
                </div>

                {/* Current preview banner */}
                {imageUrl ? (
                  <div className="flex items-center space-x-3 bg-[#060814] border border-slate-800 rounded-xl p-3">
                    <img src={imageUrl} alt="Preview" className="h-16 w-16 object-cover rounded-xl border border-slate-800 shrink-0 bg-slate-900" />
                    <div className="text-left overflow-hidden">
                      <p className="text-xs font-semibold text-slate-200">Selected Image Loaded</p>
                      <p className="text-[10px] text-indigo-400 truncate max-w-[200px] sm:max-w-xs">{imageUrl.startsWith('data:') ? 'Custom Uploaded File' : imageUrl}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3 bg-slate-950/20 border border-dashed border-slate-800 rounded-xl p-3">
                    <div className="h-12 w-12 rounded-lg bg-slate-900/60 border border-slate-800/40 flex items-center justify-center text-slate-600">
                      <ImageIcon className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-slate-400">No Image Selected</p>
                      <p className="text-[10px] text-slate-600">Uses fallback high-res laptop placeholder</p>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5 text-left">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Upload Image File</span>
                  <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-800/80 border-dashed rounded-xl cursor-pointer bg-[#060814] hover:bg-slate-950/60 transition-colors">
                    <div className="flex flex-col items-center justify-center text-center px-3 py-1">
                      <Upload className="w-5 h-5 mb-1 text-indigo-400" />
                      <p className="text-[11px] font-semibold text-slate-300">Click to upload photo</p>
                      <p className="text-[9px] text-slate-500 mt-0.5">Optimized for mobile storage</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            const img = new Image();
                            img.onload = () => {
                              // Downscale and compress
                              const canvas = document.createElement('canvas');
                              let width = img.width;
                              let height = img.height;
                              const MAX_SIZE = 800; // Keep optimal high resolution but super compact size

                              if (width > height) {
                                if (width > MAX_SIZE) {
                                  height *= MAX_SIZE / width;
                                  width = MAX_SIZE;
                                }
                              } else {
                                if (height > MAX_SIZE) {
                                  width *= MAX_SIZE / height;
                                  height = MAX_SIZE;
                                }
                              }

                              canvas.width = width;
                              canvas.height = height;

                              const ctx = canvas.getContext('2d');
                              if (ctx) {
                                ctx.drawImage(img, 0, 0, width, height);
                                // Compress as JPEG to make it highly efficient (usually ~40KB - 80KB)
                                const compressedUrl = canvas.toDataURL('image/jpeg', 0.75);
                                setImageUrl(compressedUrl);
                              } else {
                                setImageUrl(event.target?.result as string);
                              }
                            };
                            img.src = event.target?.result as string;
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Specification checklist section */}
              <div className="border-t border-slate-800 pt-4 text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 block mb-3">
                  Laptop Hardware Specifications (Optional)
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Processor (Optional)</label>
                    <input
                      type="text"
                      value={processor}
                      onChange={(e) => setProcessor(e.target.value)}
                      placeholder="e.g. Intel Core Ultra 7 / AMD Ryzen"
                      className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Memory / RAM (Optional)</label>
                    <input
                      type="text"
                      value={ram}
                      onChange={(e) => setRam(e.target.value)}
                      placeholder="e.g. 16GB DDR5"
                      className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Storage Drive (Optional)</label>
                    <input
                      type="text"
                      value={storage}
                      onChange={(e) => setStorage(e.target.value)}
                      placeholder="e.g. 512GB SSD"
                      className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Graphics Adapter (Optional)</label>
                    <input
                      type="text"
                      value={graphics}
                      onChange={(e) => setGraphics(e.target.value)}
                      placeholder="e.g. NVIDIA RTX / Integrated"
                      className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Display Specification (Optional)</label>
                    <input
                      type="text"
                      value={screen}
                      onChange={(e) => setScreen(e.target.value)}
                      placeholder='e.g. 14" IPS Standard Display'
                      className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="text-left">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Overviews & Description (Optional)</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Thin and lightweight everyday performer featuring responsive performance."
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] p-3 font-sans text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                />
              </div>

              {/* Submit panel */}
              <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-400 hover:bg-slate-900 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-950/40 transition-colors cursor-pointer flex items-center space-x-1.5"
                >
                  <Check className="h-4 w-4" />
                  <span>{formMode === 'add' ? 'Create Product' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {isChangePasswordOpen && (
        <div id="change-password-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md rounded-3xl border border-slate-800 bg-[#0D1220] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Key className="h-4 w-4" />
                </div>
                <h3 className="font-display font-black text-white text-base text-left">Change Admin Password</h3>
              </div>
              <button
                onClick={() => {
                  setIsChangePasswordOpen(false);
                  setChangePasswordError('');
                  setChangePasswordSuccess('');
                }}
                className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
              {changePasswordError && (
                <div className="bg-rose-950/40 border border-rose-900/30 text-rose-400 rounded-xl p-3 text-xs text-left flex items-start space-x-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{changePasswordError}</span>
                </div>
              )}

              {changePasswordSuccess && (
                <div className="bg-emerald-950/40 border border-emerald-900/30 text-emerald-400 rounded-xl p-3 text-xs text-left flex items-start space-x-2">
                  <Check className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{changePasswordSuccess}</span>
                </div>
              )}

              <div className="text-left">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Current Password</label>
                <input
                  type="password"
                  required
                  value={oldPasswordInput}
                  onChange={(e) => setOldPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="text-left">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">New Password</label>
                <input
                  type="password"
                  required
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="text-left">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-2 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsChangePasswordOpen(false);
                    setChangePasswordError('');
                    setChangePasswordSuccess('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-900 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-950/40 transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Update Password</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Database Maintenance Modal */}
      {isDbManagerOpen && (
        <div id="database-manager-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-3xl border border-slate-800 bg-[#0D1220] p-6 shadow-2xl space-y-6 my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
              <div className="flex items-center space-x-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Database className="h-4.5 w-4.5" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-black text-white text-base">Local Database Console</h3>
                  <p className="text-[10px] text-slate-400 font-sans mt-0.5">Manage, backup, seed, and bulk import laptop catalogs</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsDbManagerOpen(false);
                  setDbOperationError('');
                  setDbOperationSuccess('');
                  setImportJsonInput('');
                }}
                className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Diagnostic Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#060814] border border-slate-800/60 p-3 rounded-xl text-left">
                <span className="text-[9px] font-bold text-slate-500 uppercase">Records Count</span>
                <p className="text-lg font-black text-white mt-1 font-mono">{laptops.length}</p>
              </div>
              <div className="bg-[#060814] border border-slate-800/60 p-3 rounded-xl text-left">
                <span className="text-[9px] font-bold text-slate-500 uppercase">Brands Listed</span>
                <p className="text-lg font-black text-indigo-400 mt-1 font-mono">
                  {new Set(laptops.map(l => l.brand)).size}
                </p>
              </div>
              <div className="bg-[#060814] border border-slate-800/60 p-3 rounded-xl text-left">
                <span className="text-[9px] font-bold text-slate-500 uppercase">Categories</span>
                <p className="text-lg font-black text-indigo-400 mt-1 font-mono">
                  {new Set(laptops.map(l => l.category)).size}
                </p>
              </div>
              <div className="bg-[#060814] border border-slate-800/60 p-3 rounded-xl text-left">
                <span className="text-[9px] font-bold text-slate-500 uppercase">Total Asset Value</span>
                <p className="text-lg font-black text-amber-400 mt-1 font-mono">
                  AED {laptops.reduce((sum, l) => sum + l.price, 0).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Notifications */}
            {dbOperationError && (
              <div className="bg-rose-950/40 border border-rose-900/30 text-rose-400 rounded-xl p-3.5 text-xs text-left flex items-start space-x-2.5 animate-pulse">
                <AlertTriangle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>{dbOperationError}</span>
              </div>
            )}

            {dbOperationSuccess && (
              <div className="bg-emerald-950/40 border border-emerald-900/30 text-emerald-400 rounded-xl p-3.5 text-xs text-left flex items-start space-x-2.5 animate-fade-in">
                <Check className="h-4.5 w-4.5 shrink-0 mt-0.5 text-emerald-400" />
                <span>{dbOperationSuccess}</span>
              </div>
            )}

            {/* Quick Actions Row */}
            <div className="space-y-2 text-left">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quick Actions</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={handleExportData}
                  className="flex items-center justify-center space-x-2 p-2.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Download className="h-4 w-4 text-indigo-400" />
                  <span>Copy DB to Clipboard</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBackup}
                  className="flex items-center justify-center space-x-2 p-2.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Download className="h-4 w-4 text-amber-400" />
                  <span>Download JSON Backup</span>
                </button>
                <button
                  type="button"
                  onClick={handleSeedMockData}
                  className="flex items-center justify-center space-x-2 p-2.5 bg-indigo-950/20 hover:bg-indigo-900/20 text-indigo-400 hover:text-indigo-300 rounded-xl border border-indigo-900/35 text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Seed Mock Stock (+3 Rigs)</span>
                </button>
              </div>
            </div>

            {/* Bulk Import JSON Section */}
            <form className="space-y-4 text-left">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bulk Database Import (JSON List)</label>
                  <span className="text-[10px] text-slate-500 font-semibold">Array of laptop records required</span>
                </div>
                <textarea
                  rows={5}
                  value={importJsonInput}
                  onChange={(e) => setImportJsonInput(e.target.value)}
                  placeholder='[\n  {\n    "id": "custom-laptop-1",\n    "name": "ZenBook 14 OLED",\n    "brand": "Asus",\n    "category": "Business Laptop",\n    "price": 3499,\n    "specs": {\n      "processor": "Intel Core Ultra 5"\n    }\n  }\n]'
                  className="w-full rounded-2xl border border-slate-800 bg-[#060814] px-4 py-3 font-mono text-xs text-white placeholder-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              {/* Guide snippet */}
              <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-800/40 text-xs space-y-1.5 text-slate-400 leading-relaxed font-sans">
                <p className="font-bold text-white text-[10px] uppercase text-indigo-400">Database Schema Guide:</p>
                <p>Required Fields: <code className="text-slate-300 font-mono text-[11px]">name</code>, <code className="text-slate-300 font-mono text-[11px]">brand</code>, <code className="text-slate-300 font-mono text-[11px]">category</code>, and numeric <code className="text-slate-300 font-mono text-[11px]">price</code>.</p>
                <p>Optional: <code className="text-slate-500 font-mono">id</code>, <code className="text-slate-500 font-mono">description</code>, <code className="text-slate-500 font-mono">imageUrl</code>, <code className="text-slate-500 font-mono">specs &#123; processor, ram, storage, graphics, screen &#125;</code>, and <code className="text-slate-500 font-mono">isNewArrival</code>.</p>
              </div>

              {/* Form Operations */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <span className="text-[10px] text-slate-500 italic font-medium">Select Merge to append new listings, or Overwrite to replace entire catalog.</span>
                <div className="flex items-center space-x-2.5 w-full sm:w-auto shrink-0 justify-end">
                  <button
                    type="button"
                    onClick={(e) => handleImportSubmit(e, true)}
                    className="w-full sm:w-auto px-4 py-2.5 bg-indigo-950/50 hover:bg-indigo-900/30 text-indigo-400 border border-indigo-900/40 text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center space-x-1"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Merge (Safe Append)</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      if (window.confirm('WARNING: This will replace the entire active products database with your imported JSON list! Proceed?')) {
                        handleImportSubmit(e, false);
                      }
                    }}
                    className="w-full sm:w-auto px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-950/40 transition-colors cursor-pointer flex items-center justify-center space-x-1"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Overwrite Catalog</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Contact Details Modal */}
      {isEditContactOpen && (
        <div id="edit-contact-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-3xl border border-slate-800 bg-[#0D1220] p-6 sm:p-8 shadow-2xl space-y-6 my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-black text-white text-base">Edit Contact & Social Settings</h3>
                  <p className="text-[10px] text-slate-400 font-sans mt-0.5">Customize phone hotlines, office location, business hours and socials</p>
                </div>
              </div>
              <button
                onClick={() => setIsEditContactOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Notifications */}
            {contactErrorMessage && (
              <div className="bg-rose-950/40 border border-rose-900/30 text-rose-400 rounded-xl p-3.5 text-xs text-left flex items-start space-x-2.5 animate-pulse">
                <AlertTriangle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>{contactErrorMessage}</span>
              </div>
            )}

            {contactSuccessMessage && (
              <div className="bg-emerald-950/40 border border-emerald-900/30 text-emerald-400 rounded-xl p-3.5 text-xs text-left flex items-start space-x-2.5 animate-fade-in">
                <Check className="h-4.5 w-4.5 shrink-0 mt-0.5 text-emerald-400" />
                <span>{contactSuccessMessage}</span>
              </div>
            )}

            <form onSubmit={handleUpdateContactSubmit} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Store Name</label>
                  <input
                    type="text"
                    required
                    value={contactStoreName}
                    onChange={(e) => setContactStoreName(e.target.value)}
                    placeholder="LaptopHub Store"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Store Subtitle</label>
                  <input
                    type="text"
                    required
                    value={contactSubtitle}
                    onChange={(e) => setContactSubtitle(e.target.value)}
                    placeholder="Authorized High-End Notebook Distributor"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Primary Hotline</label>
                  <input
                    type="text"
                    required
                    value={contactPhone1}
                    onChange={(e) => setContactPhone1(e.target.value)}
                    placeholder="+1 (800) 555-NOTE"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Secondary Hotline</label>
                  <input
                    type="text"
                    value={contactPhone2}
                    onChange={(e) => setContactPhone2(e.target.value)}
                    placeholder="+1 (555) 123-4567"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Primary Email Support</label>
                  <input
                    type="email"
                    required
                    value={contactEmail1}
                    onChange={(e) => setContactEmail1(e.target.value)}
                    placeholder="enquiries@laptophub.store"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Secondary Email Support</label>
                  <input
                    type="email"
                    value={contactEmail2}
                    onChange={(e) => setContactEmail2(e.target.value)}
                    placeholder="sales@laptophub.store"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Address Line 1</label>
                  <input
                    type="text"
                    required
                    value={contactAddressLine1}
                    onChange={(e) => setContactAddressLine1(e.target.value)}
                    placeholder="100 Silicon Highway, Suite 400"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Address Line 2</label>
                  <input
                    type="text"
                    value={contactAddressLine2}
                    onChange={(e) => setContactAddressLine2(e.target.value)}
                    placeholder="Tech District, San Francisco, CA 94105"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Hours Weekdays</label>
                  <input
                    type="text"
                    required
                    value={contactHoursLine1}
                    onChange={(e) => setContactHoursLine1(e.target.value)}
                    placeholder="Monday – Friday: 09:00 - 18:00"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Hours Weekends</label>
                  <input
                    type="text"
                    value={contactHoursLine2}
                    onChange={(e) => setContactHoursLine2(e.target.value)}
                    placeholder="Saturday: 10:00 - 15:00 • Sunday: Closed"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">WhatsApp Chat Link</label>
                  <input
                    type="text"
                    value={contactWhatsappUrl}
                    onChange={(e) => setContactWhatsappUrl(e.target.value)}
                    placeholder="https://wa.me/1234567890"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Instagram Link</label>
                  <input
                    type="text"
                    value={contactInstagramUrl}
                    onChange={(e) => setContactInstagramUrl(e.target.value)}
                    placeholder="https://instagram.com/laptophub_store"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800/60">
                <button
                  type="button"
                  onClick={() => setIsEditContactOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-400 hover:bg-slate-900 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={contactIsSubmitting}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-900 disabled:opacity-45 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-950/40 transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>{contactIsSubmitting ? 'Syncing...' : 'Save Settings'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Manager Bento Modal */}
      {isCategoryManagerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto animate-fade-in text-slate-300">
          <div className="relative w-full max-w-4xl bg-[#0D1220] rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 max-h-[90vh] overflow-y-auto flex flex-col gap-6 my-8">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="text-left">
                <div className="inline-flex items-center space-x-1.5 rounded-full bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300 ring-1 ring-purple-400/15 mb-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-purple-400" />
                  <span>Category Catalog Architect</span>
                </div>
                <h2 className="font-display font-extrabold text-white text-xl">
                  Manage Product Segments
                </h2>
                <p className="font-sans text-[11px] text-slate-500">
                  Configure custom categories to organize listings and tailor customer filtration flows.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsCategoryManagerOpen(false);
                  resetCategoryForm();
                }}
                className="p-1 rounded-lg hover:bg-slate-900 text-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Error & Success Messages */}
            {categoryOperationError && (
              <div className="bg-rose-950/40 border border-rose-900/30 text-rose-400 rounded-2xl p-4 text-xs text-left flex items-start space-x-2.5 animate-pulse">
                <AlertTriangle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>{categoryOperationError}</span>
              </div>
            )}

            {categoryOperationSuccess && (
              <div className="bg-emerald-950/40 border border-emerald-900/30 text-emerald-400 rounded-2xl p-4 text-xs text-left flex items-start space-x-2.5 animate-fade-in">
                <Check className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>{categoryOperationSuccess}</span>
              </div>
            )}

            {/* Bento Grid Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Categories List (Col span 7) */}
              <div className="lg:col-span-7 bg-[#060814]/40 border border-slate-800/80 rounded-2xl p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="font-display font-bold text-white text-xs uppercase tracking-wider">Active Segments ({categories.length})</h3>
                  <span className="text-[10px] text-slate-500 font-sans">Click edit to modify</span>
                </div>

                <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
                  {categories.map((cat) => {
                    const laptopsInCat = laptops.filter(l => l.category === cat.id).length;
                    return (
                      <div 
                        key={cat.id} 
                        className={`group flex items-start justify-between p-3.5 rounded-xl border transition-all ${
                          editingCategoryId === cat.id 
                            ? 'bg-purple-950/15 border-purple-800/60' 
                            : 'bg-slate-950/45 border-slate-850 hover:bg-slate-900/50 hover:border-slate-800'
                        }`}
                      >
                        <div className="flex space-x-3.5 text-left min-w-0">
                          {cat.imageUrl && (
                            <img 
                              src={cat.imageUrl} 
                              alt={cat.name} 
                              className="h-10 w-10 object-cover rounded-lg border border-slate-800 shrink-0 mt-0.5"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-display font-bold text-slate-100 text-xs truncate">{cat.name}</h4>
                              <span className="text-[9px] font-mono bg-slate-900 text-slate-500 px-1.5 py-0.5 rounded border border-slate-800/50 uppercase">ID: {cat.id}</span>
                            </div>
                            <p className="font-sans text-[10px] text-slate-400 mt-1 leading-relaxed line-clamp-2">
                              {cat.description}
                            </p>
                            <div className="flex items-center space-x-2 mt-1 text-[9px] text-slate-500 font-sans">
                              <span>Active listings: <strong className="text-slate-300 font-semibold">{laptopsInCat}</strong></span>
                            </div>
                          </div>
                        </div>

                        {/* Row Actions */}
                        <div className="flex items-center space-x-1.5 shrink-0 ml-3">
                          <button
                            type="button"
                            onClick={() => handleEditCategoryClick(cat)}
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer"
                            title="Edit this segment"
                          >
                            <Edit2 className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCategoryClick(cat.id)}
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-950/30 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                            title="Delete this segment"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Add/Edit Form (Col span 5) */}
              <div className="lg:col-span-5 bg-[#060814]/20 border border-slate-800/60 rounded-2xl p-5">
                <form onSubmit={handleCategorySubmit} className="space-y-4">
                  <div className="border-b border-slate-850 pb-3 mb-1 text-left">
                    <h3 className="font-display font-bold text-white text-xs uppercase tracking-wider">
                      {categoryFormMode === 'add' ? 'Construct New Segment' : 'Modify Existing Segment'}
                    </h3>
                  </div>

                  <div className="text-left">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Unique Category ID / Key</label>
                    <input
                      type="text"
                      required
                      disabled={categoryFormMode === 'edit'}
                      value={categoryInputId}
                      onChange={(e) => setCategoryInputId(e.target.value)}
                      placeholder="e.g. Gaming Laptop, ultrabook"
                      className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 disabled:opacity-50 disabled:bg-slate-950 disabled:border-slate-900"
                    />
                    <p className="text-[9px] text-slate-500 font-sans mt-1.5 leading-relaxed">
                      Must be unique. This value maps directly to the product's `category` field database record.
                    </p>
                  </div>

                  <div className="text-left">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Display Title</label>
                    <input
                      type="text"
                      required
                      value={categoryInputName}
                      onChange={(e) => setCategoryInputName(e.target.value)}
                      placeholder="e.g. Gaming Laptops, Creator Hub"
                      className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                    />
                  </div>

                  <div className="text-left">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Description Brief</label>
                    <textarea
                      required
                      rows={3}
                      value={categoryInputDescription}
                      onChange={(e) => setCategoryInputDescription(e.target.value)}
                      placeholder="e.g. Extreme graphics rigs for seamless game-dev and CAD workloads."
                      className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                    />
                  </div>

                  <div className="text-left">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Hero Backdrop URL (Optional)</label>
                    <input
                      type="url"
                      value={categoryInputImageUrl}
                      onChange={(e) => setCategoryInputImageUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                    />
                  </div>

                  {/* Form Action Controls */}
                  <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800/60">
                    {categoryFormMode === 'edit' && (
                      <button
                        type="button"
                        onClick={resetCategoryForm}
                        className="px-3 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                      >
                        Reset Form
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={categoryIsSubmitting}
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-900 disabled:opacity-45 text-white text-xs font-bold rounded-lg shadow-lg shadow-purple-950/40 transition-colors cursor-pointer flex items-center space-x-1"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{categoryIsSubmitting ? 'Processing...' : categoryFormMode === 'add' ? 'Construct Segment' : 'Commit Changes'}</span>
                    </button>
                  </div>
                </form>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Customer Contact Messages Modal */}
      {isMessagesOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-4xl bg-[#0D1220] rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 max-h-[90vh] overflow-y-auto my-8 flex flex-col">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div className="text-left">
                <div className="flex items-center space-x-2">
                  <span className="h-2 w-2 rounded-full bg-teal-500"></span>
                  <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest font-sans">Contact Center</span>
                </div>
                <h2 className="font-display font-extrabold text-xl text-white mt-1">Customer Inquiries</h2>
                <p className="font-sans text-[11px] text-slate-400">Review messages submitted through the public contact form.</p>
              </div>
              <button
                onClick={() => setIsMessagesOpen(false)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto min-h-[300px] max-h-[60vh] pr-1">
              {isLoadingMessages ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
                  <span className="text-xs text-slate-400 mt-3 font-sans">Loading customer inquiries...</span>
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="p-4 bg-teal-950/15 border border-teal-900/30 rounded-full mb-4">
                    <Mail className="h-8 w-8 text-teal-500" />
                  </div>
                  <h3 className="font-display font-bold text-slate-200 text-sm">No Messages Yet</h3>
                  <p className="font-sans text-xs text-slate-500 max-w-sm mt-1 leading-relaxed">
                    Any queries, bulk orders, or technical support messages sent from the store contact form will populate here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="group bg-slate-950/50 border border-slate-850 hover:border-slate-800 rounded-2xl p-5 transition-all text-left flex flex-col justify-between"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-slate-900 pb-3 mb-3">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-sans font-bold text-sm text-slate-100">{msg.name}</span>
                            <span className="text-[10px] text-slate-500 font-mono">({msg.email})</span>
                          </div>
                          <div className="font-display font-bold text-xs text-teal-400 mt-1 uppercase tracking-wider">
                            Subject: {msg.subject}
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 shrink-0">
                          <span className="text-[10px] font-mono text-slate-500">
                            {msg.createdAt ? new Date(msg.createdAt).toLocaleString(undefined, {
                              dateStyle: 'medium',
                              timeStyle: 'short'
                            }) : 'Just now'}
                          </span>
                          <button
                            onClick={() => msg.id && handleDeleteMessage(msg.id)}
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-950/30 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                            title="Delete message"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="font-sans text-xs text-slate-300 whitespace-pre-wrap leading-relaxed bg-[#060814]/45 p-3 rounded-xl border border-slate-900/50">
                        {msg.message}
                      </div>

                      <div className="mt-3 flex items-center justify-end space-x-2">
                        <a
                          href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                          className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] font-semibold text-slate-300 hover:text-white transition-colors"
                        >
                          <Mail className="h-3 w-3" />
                          <span>Reply via Email</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end pt-4 mt-6 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsMessagesOpen(false)}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white text-xs font-bold rounded-xl border border-slate-800 transition-colors cursor-pointer"
              >
                Close Panel
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
