'use client';

import { useStorage } from '@/context/StorageContext';
import AdminCard from '@/components/admin/AdminCard';
import AdminButton from '@/components/admin/AdminButton';
import { HiExclamation, HiGlobe, HiCurrencyDollar, HiMail } from 'react-icons/hi';

export default function SettingsPage() {
  const { resetData } = useStorage();

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      {/* General Configuration */}
      <AdminCard title="Store Configuration">
         <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                        <HiGlobe className="w-4 h-4" /> Store Name
                    </label>
                    <input 
                        type="text" 
                        disabled 
                        value="Shree Collection Maheshna" 
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed font-medium" 
                    />
                    <p className="text-xs text-gray-400">Contact admin to change store name.</p>
                </div>
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                        <HiMail className="w-4 h-4" /> Support Email
                    </label>
                    <input 
                        type="email" 
                        defaultValue="support@shreecollection.com" 
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-gray-900" 
                    />
                </div>
            </div>
            
            <div className="space-y-2">
                 <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                    <HiCurrencyDollar className="w-4 h-4" /> Currency
                 </label>
                 <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white font-medium text-gray-900">
                     <option>INR (₹) - Indian Rupee</option>
                     <option>USD ($) - US Dollar</option>
                 </select>
            </div>

            <div className="pt-4 flex justify-end">
                <AdminButton type="button">Save Changes</AdminButton>
            </div>
         </form>
      </AdminCard>

      {/* Danger Zone */}
      <div className="bg-red-50/50 rounded-xl border border-red-100 overflow-hidden">
         <div className="px-8 py-6 border-b border-red-100 bg-red-50/50 flex items-center gap-3">
              <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                <HiExclamation className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-red-900">Danger Zone</h3>
         </div>
         <div className="p-8">
            <h4 className="font-bold text-gray-900 mb-2">Reset Application Data</h4>
            <p className="text-sm text-gray-600 mb-6 max-w-2xl leading-relaxed">
                This action will permanently delete all your custom products, categories, and orders. 
                The application will revert to the initial dummy data set. 
                <br/><strong>This cannot be undone.</strong>
            </p>
            <AdminButton 
                variant="danger"
                onClick={() => {
                    if(confirm('Are you sure you want to reset all data? This cannot be undone.')) resetData();
                }}
            >
                Reset to Default Data
            </AdminButton>
         </div>
      </div>
    </div>
  );
}
