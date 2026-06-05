"use client";
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import DataGrid from '@/components/DataGrid';
import Modal from '@/components/Modal';
import { useLanguage } from '@/lib/i18nContext';
import { usersList } from '@/lib/mockData';
import { Users, UserPlus, Settings2, Edit2, Shield, Search } from 'lucide-react';

export default function AdminPage() {
  const { t } = useLanguage();
  const [isInviteModalOpen, setInviteModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleEdit = (user) => {
    setSelectedUser(user);
    setEditModalOpen(true);
  };

  const userColumns = [t('colName'), t('colEmailAddress'), t('colRole'), t('colBranchScope'), t('colStatus'), t('colActions')];
  const formattedUsers = usersList.map(u => ({
    name: (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-500 font-bold text-xs border border-brand-500/30">
          {u.name.split(' ').map(n => n[0]).join('')}
        </div>
        <span className="font-medium text-white">{u.name}</span>
      </div>
    ),
    email: <span className="text-white/60">{u.email}</span>,
    role: (
      <span className="flex items-center gap-1.5 text-xs text-white/80">
        {u.role === 'superAdmin' && <Shield className="w-3 h-3 text-brand-500" />}
        {t(u.role)}
      </span>
    ),
    scope: <span className="text-white/60 text-xs">{t(u.scope)}</span>,
    status: (
      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider
        ${u.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
        {t(u.status)}
      </span>
    ),
    actions: {
      render: () => (
        <button 
          onClick={() => handleEdit(u)}
          className="p-1.5 bg-white/5 hover:bg-brand-500/20 text-white/40 hover:text-brand-500 border border-transparent hover:border-brand-500/30 rounded transition-all"
        >
          <Edit2 className="w-4 h-4" />
        </button>
      )
    }
  }));

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-3">
            <Users className="w-8 h-8 text-brand-500" /> {t('administration')}
          </h1>
          <p className="text-white/50 text-sm">{t('adminDesc')}</p>
        </div>
        
        <button 
          onClick={() => setInviteModalOpen(true)}
          className="px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black font-semibold rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-brand-500/20"
        >
          <UserPlus className="w-4 h-4" /> {t('inviteUser')}
        </button>
      </div>

      <div className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="relative w-full sm:w-72">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
            <input 
              type="text" 
              placeholder={t('searchUsers')} 
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 ps-9 pe-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          <button className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white/70 text-sm font-medium transition-all flex items-center gap-2">
            <Settings2 className="w-4 h-4" /> {t('manageRoles')}
          </button>
        </div>

        <DataGrid columns={userColumns} data={formattedUsers} />
      </div>

      {/* Invite Modal */}
      <Modal 
        isOpen={isInviteModalOpen} 
        onClose={() => setInviteModalOpen(false)}
        title={t('inviteNewUser')}
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs text-white/50 mb-1 block">{t('emailAddress')}</label>
            <input 
              type="email" 
              placeholder="user@restaurant.com" 
              className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all text-start"
            />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">{t('assignRole')}</label>
            <select className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-500 transition-all appearance-none text-start">
              <option>{t('branchManager')}</option>
              <option>{t('regionalManager')}</option>
              <option>{t('analyst')}</option>
              <option>{t('superAdmin')}</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">{t('branchScope')}</label>
            <div className="p-3 bg-black/40 border border-white/10 rounded-lg space-y-2 max-h-32 overflow-y-auto">
              {['downtown', 'mallBranch', 'uptown', 'airport'].map(b => (
                <label key={b} className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
                  <input type="checkbox" className="accent-brand-500" /> {t(b)}
                </label>
              ))}
            </div>
          </div>
          <div className="pt-4 border-t border-white/10 flex justify-end gap-3 mt-6">
            <button 
              onClick={() => setInviteModalOpen(false)}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-all text-sm font-medium"
            >
              {t('cancel')}
            </button>
            <button className="px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black rounded-lg transition-all text-sm font-semibold shadow-lg shadow-brand-500/20">
              {t('sendInvitation')}
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Role Modal */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setEditModalOpen(false)}
        title={t('editUserRole')}
      >
        {selectedUser && (
          <div className="space-y-4">
            <div className="p-3 bg-brand-500/10 border border-brand-500/20 rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-500 font-bold border border-brand-500/30">
                {selectedUser.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="text-start">
                <p className="font-medium text-white text-sm">{selectedUser.name}</p>
                <p className="text-xs text-white/50">{selectedUser.email}</p>
              </div>
            </div>
            
            <div>
              <label className="text-xs text-white/50 mb-1 block">{t('accountStatus')}</label>
              <div className="flex gap-4 p-1 bg-black/40 rounded-lg border border-white/10 w-max">
                <button className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${selectedUser.status === 'active' ? 'bg-green-500/20 text-green-400' : 'text-white/40 hover:text-white'}`}>{t('active')}</button>
                <button className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${selectedUser.status === 'disabled' ? 'bg-red-500/20 text-red-400' : 'text-white/40 hover:text-white'}`}>{t('disabled')}</button>
              </div>
            </div>

            <div>
              <label className="text-xs text-white/50 mb-1 block">{t('updateRole')}</label>
              <select defaultValue={t(selectedUser.role)} className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-500 transition-all appearance-none text-start">
                <option>{t('branchManager')}</option>
                <option>{t('regionalManager')}</option>
                <option>{t('analyst')}</option>
                <option>{t('superAdmin')}</option>
              </select>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end gap-3 mt-6">
              <button 
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-all text-sm font-medium"
              >
                {t('cancel')}
              </button>
              <button 
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black rounded-lg transition-all text-sm font-semibold shadow-lg shadow-brand-500/20"
              >
                {t('saveChanges')}
              </button>
            </div>
          </div>
        )}
      </Modal>

    </Layout>
  );
}
