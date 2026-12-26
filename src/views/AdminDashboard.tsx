"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { produce } from 'immer';
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  Calendar, 
  Bell, 
  Plus, 
  Trash2, 
  FileText,
  ShieldAlert,
  Shield,
  Award,
  Trophy,
  BookOpen,
  Utensils,
  History,
  HelpCircle,
  Mail,
  BadgeCheck,
  PieChart,
  Ticket,
  Tag,
  SlidersHorizontal,
  Clock,
  Code2
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useRouter, useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { DEFAULT_CONTENT } from '@/data/default-content';
import { MATH_RESOURCES } from '@/data/resourcesData';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { DashboardSection } from '../components/dashboard/DashboardSection';
import { DashboardButton } from '../components/dashboard/DashboardButton';
import { deleteFileFromStorage } from '../lib/storage';
import { safeJsonClone } from '../lib/utils';
import { cleanDisplayEmail } from '../lib/utils';
import { normalizeSection, SUPER_ADMIN_TABS } from '../lib/adminConfig';

const SectionLoader = ({ title }: { title: string }) => (
  <div className="min-h-[350px] flex flex-col items-center justify-center gap-4 p-8 rounded-3xl bg-white/[0.01] border border-white/5">
    <div className="w-8 h-8 rounded-full border-2 border-amber-500/20 border-t-amber-500 animate-spin" />
    <span className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
      Loading {title}...
    </span>
  </div>
);

const DashboardHomeSection = dynamic(
  () => import('../components/dashboard/sections/DashboardHomeSection').then(m => m.DashboardHomeSection),
  { loading: () => <SectionLoader title="Home Section" />, ssr: false }
);
const DashboardAboutSection = dynamic(
  () => import('../components/dashboard/sections/DashboardAboutSection').then(m => m.DashboardAboutSection),
  { loading: () => <SectionLoader title="About Section" />, ssr: false }
);
const DashboardEventsSection = dynamic(
  () => import('../components/dashboard/sections/DashboardEventsSection').then(m => m.DashboardEventsSection),
  { loading: () => <SectionLoader title="Events Section" />, ssr: false }
);
const DashboardNoticesSection = dynamic(
  () => import('../components/dashboard/sections/DashboardNoticesSection').then(m => m.DashboardNoticesSection),
  { loading: () => <SectionLoader title="Notices Section" />, ssr: false }
);
const DashboardPanelSection = dynamic(
  () => import('../components/dashboard/sections/DashboardPanelSection').then(m => m.DashboardPanelSection),
  { loading: () => <SectionLoader title="Panel Section" />, ssr: false }
);
const DashboardGallerySection = dynamic(
  () => import('../components/dashboard/sections/DashboardGallerySection').then(m => m.DashboardGallerySection),
  { loading: () => <SectionLoader title="Gallery Section" />, ssr: false }
);
const DashboardArticlesSection = dynamic(
  () => import('../components/dashboard/sections/DashboardArticlesSection'),
  { loading: () => <SectionLoader title="Articles Section" />, ssr: false }
);
const DashboardSiteSection = dynamic(
  () => import('../components/dashboard/sections/DashboardSiteSection').then(m => m.DashboardSiteSection),
  { loading: () => <SectionLoader title="Site Config Section" />, ssr: false }
);
const DashboardMemberManagementSection = dynamic(
  () => import('../components/dashboard/sections/DashboardMemberManagementSection').then(m => m.DashboardMemberManagementSection),
  { loading: () => <SectionLoader title="Members Section" />, ssr: false }
);
const DashboardEcMemberManagementSection = dynamic(
  () => import('../components/dashboard/sections/DashboardEcMemberManagementSection').then(m => m.DashboardEcMemberManagementSection),
  { loading: () => <SectionLoader title="EC Members Section" />, ssr: false }
);
const FoodManagementSection = dynamic(
  () => import('../components/dashboard/sections/FoodManagementSection').then(m => m.FoodManagementSection),
  { loading: () => <SectionLoader title="Food Management" />, ssr: false }
);
const ChallengeManagementSection = dynamic(
  () => import('../components/dashboard/sections/ChallengeManagementSection').then(m => m.ChallengeManagementSection),
  { loading: () => <SectionLoader title="Challenge Problems" />, ssr: false }
);
const DashboardAuditLogsSection = dynamic(
  () => import('../components/dashboard/sections/DashboardAuditLogsSection').then(m => m.DashboardAuditLogsSection),
  { loading: () => <SectionLoader title="Audit Logs" />, ssr: false }
);
const EmailConfirmationsSection = dynamic(
  () => import('../components/dashboard/sections/EmailConfirmationsSection').then(m => m.EmailConfirmationsSection),
  { loading: () => <SectionLoader title="Email Logs" />, ssr: false }
);
const EventRegistrationsSection = dynamic(
  () => import('../components/dashboard/sections/EventRegistrationsSection').then(m => m.EventRegistrationsSection),
  { loading: () => <SectionLoader title="Event Registrations" />, ssr: false }
);
const CaParticipantsSection = dynamic(
  () => import('../components/dashboard/sections/CaParticipantsSection').then(m => m.CaParticipantsSection),
  { loading: () => <SectionLoader title="CA Participants" />, ssr: false }
);
const StatisticsSection = dynamic(
  () => import('../components/dashboard/sections/StatisticsSection').then(m => m.StatisticsSection),
  { loading: () => <SectionLoader title="Statistics" />, ssr: false }
);
const TicketPurchaseSection = dynamic(
  () => import('../components/dashboard/sections/TicketPurchaseSection').then(m => m.TicketPurchaseSection),
  { loading: () => <SectionLoader title="Ticket Purchase" />, ssr: false }
);
const DashboardHandoutsSection = dynamic(
  () => import('../components/dashboard/sections/DashboardHandoutsSection').then(m => m.DashboardHandoutsSection),
  { loading: () => <SectionLoader title="Session Handouts" />, ssr: false }
);
const DashboardResourcesSection = dynamic(
  () => import('../components/dashboard/sections/DashboardResourcesSection').then(m => m.DashboardResourcesSection),
  { loading: () => <SectionLoader title="Resources Library" />, ssr: false }
);
const DashboardDevelopersSection = dynamic(
  () => import('../components/dashboard/sections/DashboardDevelopersSection').then(m => m.DashboardDevelopersSection),
  { loading: () => <SectionLoader title="Developers Section" />, ssr: false }
);
const EventParticipation = dynamic(
  () => import('../components/dashboard/EventParticipation').then(m => m.EventParticipation),
  { loading: () => <SectionLoader title="Event Participation" />, ssr: false }
);
const SuperAdminPanel = dynamic(
  () => import('../components/dashboard/SuperAdminPanel').then(m => m.SuperAdminPanel),
  { loading: () => <SectionLoader title="Super Admin Panel" />, ssr: false }
);
const InterEventRegistrationConfigEditor = dynamic(
  () => import('../components/dashboard/SuperAdminPanel').then(m => m.InterEventRegistrationConfigEditor),
  { loading: () => <SectionLoader title="Inter-School Config" />, ssr: false }
);
const SupportManagement = dynamic(
  () => import('../components/dashboard/SupportManagement').then(m => m.SupportManagement),
  { loading: () => <SectionLoader title="Support Management" />, ssr: false }
);

import ConfirmModal from '../components/ConfirmModal';
import Image from 'next/image';
import { resolveImageUrl } from '../lib/utils';

import { Skeleton } from '../components/Skeleton';

import { usePerformance } from '../hooks/usePerformance';

const AdminSkeleton = () => (
  <div className="min-h-screen bg-transparent flex flex-col lg:flex-row">
    <div className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-white/5 p-6 space-y-4">
      {[1, 2, 3].map((i) => (
        <Skeleton key={i} className="h-12 w-full rounded-xl" />
      ))}
    </div>
    <div className="flex-1 p-6 lg:p-12 space-y-8">
      <div className="flex justify-between items-center">
        <Skeleton className="h-12 w-48 lg:w-64" />
        <Skeleton className="h-12 w-24 lg:w-32 rounded-xl" />
      </div>
      <Skeleton className="h-64 w-full rounded-3xl" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Skeleton className="h-48 rounded-3xl" />
        <Skeleton className="h-48 rounded-3xl" />
      </div>
    </div>
  </div>
);

interface AdminDashboardProps {
  initialSection?: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ initialSection }) => {
  const { content, loading: contentLoading, saveAllContent, seedDatabase } = useContent();
  const { user, isAdmin, isSuperAdmin, loading: authLoading } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const params = useParams();
  const { shouldReduceGfx: performanceGfx } = usePerformance();
  const shouldReduceGfx = true; // Force-disable animations within admin screens
  
  const routeSection = (params?.section as string) || initialSection;
  const initialNormalized = normalizeSection(routeSection);

  const [activeTab, setActiveTab] = useState<string>(() => {
    if (initialNormalized) return initialNormalized;
    return 'events';
  });

  // Synchronize activeTab if route changes
  useEffect(() => {
    const norm = normalizeSection((params?.section as string) || initialSection);
    if (norm && norm !== activeTab) {
      setActiveTab(norm);
    }
  }, [params?.section, initialSection, activeTab]);

  useEffect(() => {
    if (!authLoading && !params?.section && !initialSection) {
      const defaultTab = isSuperAdmin ? 'home' : 'events';
      setActiveTab(defaultTab);
    }
  }, [authLoading, isSuperAdmin, params?.section, initialSection]);

  const handleTabChange = useCallback((tabId: string) => {
    setActiveTab(tabId);
    router.push(`/admin/${tabId}`, { scroll: false });
  }, [router]);
  const [localContent, setLocalContent] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [uploading, setUploading] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ section: string, field: string, index: number, isOpen: boolean, path?: string[] }>({ 
    section: '', field: '', index: -1, isOpen: false 
  });

  const [members, setMembers] = useState<any[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [memberError, setMemberError] = useState<string | null>(null);
  const [isDeletingMember, setIsDeletingMember] = useState(false);

  const updateField = useCallback((section: string, field: string, value: any) => {
    setLocalContent((prev: any) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  }, []);

  const updateNestedField = useCallback((section: string, subSection: string, field: string, value: any) => {
    setLocalContent((prev: any) => {
      const currentSection = prev?.[section] || {};
      const currentSubSection = currentSection?.[subSection] || {};
      return {
        ...prev,
        [section]: {
          ...currentSection,
          [subSection]: {
            ...currentSubSection,
            [field]: value
          }
        }
      };
    });
  }, []);

  const addListItem = useCallback((section: string, field: string, newItem: any) => {
    setLocalContent((prev: any) => {
      const sectionData = prev[section] || {};
      const currentList = sectionData[field] || [];
      return {
        ...prev,
        [section]: {
          ...sectionData,
          [field]: [...currentList, newItem]
        }
      };
    });
  }, []);

  const removeListItem = useCallback((section: string, field: string, index: number) => {
    setConfirmDelete({ section, field, index, isOpen: true });
  }, []);

  const updateListItem = useCallback((section: string, field: string, index: number, value: any) => {
    setLocalContent((prev: any) => {
      const sectionData = prev[section] || {};
      const currentList = [...(sectionData[field] || [])];
      if (currentList[index]) {
        currentList[index] = { ...currentList[index], ...value };
      }
      return {
        ...prev,
        [section]: {
          ...sectionData,
          [field]: currentList
        }
      };
    });
  }, []);

  const updateDeepListItem = useCallback((path: string[], index: number, value: any) => {
    setLocalContent((prev: any) => produce(prev, (draft: any) => {
      let current = draft;
      for (let i = 0; i < path.length; i++) {
        if (!current[path[i]]) current[path[i]] = {};
        current = current[path[i]];
      }
      if (Array.isArray(current)) {
        current[index] = { ...current[index], ...value };
      }
    }));
  }, []);

  const addDeepListItem = useCallback((path: string[], newItem: any) => {
    setLocalContent((prev: any) => produce(prev, (draft: any) => {
      let current = draft;
      for (let i = 0; i < path.length; i++) {
        if (i === path.length - 1) {
          if (!Array.isArray(current[path[i]])) current[path[i]] = [];
          current[path[i]].push(newItem);
        } else {
          if (!current[path[i]]) current[path[i]] = {};
          current = current[path[i]];
        }
      }
    }));
  }, []);

  const removeDeepListItem = useCallback((path: string[], index: number) => {
    setConfirmDelete({ path, index, section: '', field: '', isOpen: true });
  }, []);

  const logActivity = useCallback(async (actionType: string, target: string, details: string) => {
    try {
      if (!isSupabaseConfigured) return;
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name, email')
        .eq('id', user.id)
        .maybeSingle();

      const adminEmail = profile?.email || user.email;
      const adminName = profile?.full_name || 'Admin';

      await supabase.from('admin_audit_logs').insert({
        admin_id: user.id,
        admin_email: adminEmail,
        admin_name: adminName,
        action_type: actionType,
        target: target,
        details: details
      });
    } catch (err) {
      console.error('Failed to log admin action:', err);
    }
  }, []);

  const fetchMembers = useCallback(async () => {
    setLoadingMembers(true);
    setMemberError(null);
    try {
      // 1. Fetch regular members
      const { data: standardData, error: standardError } = await supabase
        .from('member')
        .select('*');
      
      if (standardError) throw standardError;

      // 2. Fetch EC members
      let ecData: any[] = [];
      try {
        const { data: ecRes, error: ecError } = await supabase
          .from('ec_member')
          .select('*');
        if (!ecError && ecRes) {
          ecData = ecRes.map(m => ({ ...m, is_ec: true }));
        }
      } catch (e) {
        console.error("Failed to fetch from ec_member table:", e);
      }

      // Deduplicate standard members by checking if they already exist in ecData to prevent React key collisions and multiple portions/records
      const ecEmails = new Set(ecData.map(m => (m.email || m.email_address || '').toLowerCase().trim()).filter(Boolean));
      const ecIds = new Set(ecData.map(m => (m.id || '').toLowerCase()));
      const ecMemberIds = new Set(ecData.map(m => (m.member_id || '').toLowerCase()));
      const filteredStandard = (standardData || []).filter(m => {
        const idLower = (m.id || '').toLowerCase();
        const mIdLower = (m.member_id || '').toLowerCase();
        const emailLower = (m.email || m.email_address || '').toLowerCase().trim();
        return !ecIds.has(idLower) && !ecMemberIds.has(mIdLower) && !(emailLower && ecEmails.has(emailLower));
      });

      const combined = [...filteredStandard, ...ecData];
      setMembers(combined);
    } catch (err: any) {
      setMemberError(err.message || 'Failed to fetch members');
      showToast('Failed to fetch members', 'error');
    } finally {
      setLoadingMembers(false);
    }
  }, [showToast]);

  const toggleVerified = async (memberId: string, currentStatus: string) => {
    if (currentStatus === 'yes' && !isSuperAdmin) {
      showToast('Only Super Admins can unverify registered members.', 'error');
      return;
    }
    const newStatus = currentStatus === 'yes' ? 'no' : 'yes';
    try {
      const member = members.find(m => m.id === memberId);
      if (!member) throw new Error("Member not found in current list");

      const isEc = member.is_ec === true || (member.member_id && /^\d{3}$/.test(member.member_id));
      const targetTable = isEc ? 'ec_member' : 'member';

      let updates: any = { 
        verified: newStatus
      };
      
      if (newStatus === 'yes') {
        const hasValidId = isEc 
          ? (member?.member_id && /^\d{3}$/.test(String(member.member_id).trim()))
          : (member?.member_id && String(member.member_id).trim().startsWith('JMC-'));

        if (!hasValidId) {
          if (isEc) {
            let generatedId = "";
            for (let attempt = 0; attempt < 500; attempt++) {
              const val = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
              const { data } = await supabase.from('ec_member').select('id').eq('member_id', val).maybeSingle();
              if (!data) {
                generatedId = val;
                break;
              }
            }
            if (!generatedId) generatedId = Math.floor(100 + Math.random() * 900).toString();
            updates.member_id = generatedId;
          } else {
            // Generate unique ID: JMC- + 6 random digits
            const prefix = "JMC";
            const digits = Math.floor(100000 + Math.random() * 900000).toString();
            const generatedId = `${prefix}-${digits}`;
            updates.member_id = generatedId;
          }
        }
      }

      const { error } = await supabase
        .from(targetTable)
        .update(updates)
        .eq('id', memberId);
      
      if (error) {
        throw error;
      }

      // Sync matching user event registrations in event tables as well to keep Profile page state aligned
      try {
        const eventTablesList = ['primary_events', 'junior_events', 'secondary_events', 'higher_secondary_events'];
        await Promise.all(
          eventTablesList.map(tb =>
            supabase
              .from(tb)
              .update({ verified: newStatus })
              .eq('user_id', memberId)
          )
        );
      } catch (evtErr) {
        console.warn("Event tables verification sync warning (continuing membership action):", evtErr);
      }
      
      setMembers(prev => prev.map(m => m.id === memberId ? { ...m, ...updates } : m));
      showToast(`Member ${newStatus === 'yes' ? 'verified' : 'unverified'}`, 'success');

      // Send verification email automatically when status becomes verified ('yes')
      if (newStatus === 'yes') {
        const destEmail = member.email_address || member.email;
        if (destEmail) {
          fetch('/api/admin/bulk-welcome-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              members: [{
                email: destEmail,
                fullName: member.full_name || 'Member',
                memberId: updates.member_id || member.member_id || 'Pending ID',
                isVerification: true
              }]
            })
          }).catch(err => console.error("Failed to send welcome-verification email:", err));
        }
      }

      // Log action
      const actionName = newStatus === 'yes' ? 'VERIFY_MEMBER' : 'UNVERIFY_MEMBER';
      const logTarget = `Member: ${member.full_name} (${member.member_id || updates.member_id || 'Pending ID'})`;
      const logDetails = `Status toggled to ${newStatus}. Table: ${targetTable}.`;
      await logActivity(actionName, logTarget, logDetails);
    } catch (err: any) {
      console.error('Error updating member:', err);
      const errorMessage = err?.message || (typeof err === 'string' ? err : 'Unknown error');
      showToast(`Failed to update member: ${errorMessage}`, 'error');
    }
  };

  const deleteMember = async (member: any) => {
    if (!isSupabaseConfigured || !member) return;
    setIsDeletingMember(true);
    try {
      // Handle foreign key constraint: delete participation records first
      if (member.member_id) {
        const { error: partError } = await supabase
          .from('event_participation')
          .delete()
          .eq('member_id', member.member_id);
        
        if (partError) {
          console.warn("Could not delete participation records, member deletion might fail:", partError);
        }
      }

      const isEc = member.is_ec === true || (member.member_id && /^\d{3}$/.test(member.member_id));
      const targetTable = isEc ? 'ec_member' : 'member';

      const { error } = await supabase
        .from(targetTable)
        .delete()
        .eq('id', member.id);
      
      if (error) throw error;
      
      // Also delete their photo from storage if they have one
      if (member.photo_url) {
        await deleteFileFromStorage(member.photo_url);
      }
      
      setMembers(prev => prev.filter(m => m.id !== member.id));
      showToast(`Member ${member.full_name} removed from database`, "success");

      // Log action
      await logActivity('DELETE_MEMBER', `Member: ${member.full_name} (${member.member_id || 'No ID'})`, `Removed member record from ${targetTable} table.`);
    } catch (err: any) {
      console.error("Error deleting member:", err);
      showToast(`Failed to delete member: ${err.message}`, "error");
    } finally {
      setIsDeletingMember(false);
    }
  };

  const addMember = async (memberData: { 
    full_name: string, 
    class: string, 
    section: string, 
    roll: string, 
    email: string, 
    phone?: string, 
    hasAccount: boolean,
    is_ec?: boolean,
    custom_member_id?: string,
    department?: string,
    register_method?: 'both' | 'phone_only'
  }) => {
    if (!isSupabaseConfigured) return;
    try {
      let userId: string | null = null;

      const getVirtualEmail = (val: string) => {
        const trimmed = (val || '').trim().toLowerCase();
        const isPhoneInput = !trimmed.includes('@') && /^[0-9+\s\-()]+$/.test(trimmed);
        return isPhoneInput ? `${trimmed}@josephitre.club` : trimmed;
      };

      const getSlugifiedUsername = (fullName: string): string => {
        return (fullName || '')
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '_')
          .replace(/__+/g, '_')
          .replace(/^_+|_+$/g, '');
      };

      const phoneNum = (memberData.phone || '').trim();
      const phoneVirtualEmail = phoneNum ? `${phoneNum}@josephitre.club` : '';

      const finalEmail = memberData.register_method === 'phone_only'
        ? (phoneVirtualEmail || `${getSlugifiedUsername(memberData.full_name)}@josephitre.club`)
        : getVirtualEmail(memberData.email);

      // First, if phone_only, check if member or EC member already exists with this phone number
      if (memberData.register_method === 'phone_only' && phoneNum) {
        try {
          const { data: memByPhone } = await supabase
            .from('member')
            .select('id')
            .eq('phone', phoneNum)
            .limit(1);
          
          if (memByPhone && memByPhone.length > 0) {
            userId = memByPhone[0].id;
          } else {
            const { data: ecByPhone } = await supabase
              .from('ec_member')
              .select('id')
              .eq('phone', phoneNum)
              .limit(1);
            if (ecByPhone && ecByPhone.length > 0) {
              userId = ecByPhone[0].id;
            }
          }
        } catch (e) {
          console.error("Error looking up existing member by phone:", e);
        }
      }

      // If not found by phone, try to find an existing member record by email and full name
      if (!userId && (memberData.register_method === 'phone_only' || memberData.email) && memberData.full_name) {
        try {
          const { data: memByEmail } = await supabase
            .from('member')
            .select('id')
            .eq('email', finalEmail)
            .eq('full_name', memberData.full_name)
            .limit(1);
          
          if (memByEmail && memByEmail.length > 0) {
            userId = memByEmail[0].id;
          } else {
            const { data: ecByEmail } = await supabase
              .from('ec_member')
              .select('id')
              .eq('email', finalEmail)
              .eq('full_name', memberData.full_name)
              .limit(1);
            
            if (ecByEmail && ecByEmail.length > 0) {
              userId = ecByEmail[0].id;
            }
          }
        } catch (e) {
          console.error("Error looking up existing member by email/name:", e);
        }
      }

      // Second, try to find an existing member record by class/section/roll if lookup was not successful
      if (!userId && memberData.class && memberData.section && memberData.roll) {
        try {
          const { data: memByClass } = await supabase
            .from('member')
            .select('id')
            .eq('class', memberData.class)
            .eq('section', memberData.section)
            .eq('roll', memberData.roll)
            .maybeSingle();
          
          if (memByClass?.id) {
            userId = memByClass.id;
          }
        } catch (e) {
          console.error("Error looking up existing member by class/section/roll:", e);
        }
      }

      // If they don't exist yet as a member record, create/locate their auth account
      if (!userId) {
        if (!memberData.hasAccount && (memberData.email || memberData.phone)) {
          const accountEmail = memberData.register_method === 'phone_only' ? null : finalEmail;
          const accountPhone = memberData.phone || '01700000000';
          const accountPassword = memberData.phone || '12345678';

          const createRes = await fetch('/api/admin/create-user', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: accountEmail,
              phone: accountPhone,
              password: accountPassword,
              fullName: memberData.full_name,
              usePhoneAsLogin: memberData.register_method === 'phone_only'
            }),
          });

          const createData = await createRes.json();
          if (createRes.ok && (createData.userId || createData.user?.id)) {
            userId = createData.userId || createData.user?.id;
          } else {
            console.warn("Account creation endpoint response:", createData);
            if (createData.error) {
              throw new Error(createData.error);
            }
          }
        } else if (memberData.hasAccount && (memberData.register_method === 'phone_only' || memberData.email)) {
          // If user has an account, find their ID by email or virtual phone email
          let userData = null;
          try {
            const slug = (memberData.full_name || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '_').replace(/__+/g, '_').replace(/^_+|_+$/g, '');
            const virtualEmail = `${slug}@josephitre.club`;

            const { data, error: userError } = await supabase
              .from('profiles')
              .select('id')
              .or(`email.eq.${finalEmail},email.eq.${virtualEmail}${phoneVirtualEmail ? `,email.eq.${phoneVirtualEmail}` : ''}`)
              .limit(1);
            
            if (userError) throw userError;
            userData = data && data.length > 0 ? data[0] : null;
          } catch (e) {
            console.error("Error fetching user from profiles by email:", e);
          }
          
          if (!userData) {
            if (memberData.phone || memberData.email) {
              const createRes = await fetch('/api/admin/create-user', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  email: memberData.register_method === 'phone_only' ? null : finalEmail,
                  phone: memberData.phone || '01700000000',
                  password: memberData.phone || '12345678',
                  fullName: memberData.full_name,
                  usePhoneAsLogin: memberData.register_method === 'phone_only'
                }),
              });
              const createData = await createRes.json();
              if (createRes.ok && (createData.userId || createData.user?.id)) {
                userId = createData.userId || createData.user?.id;
              } else {
                throw new Error("Could not find or create an account matching those credentials.");
              }
            } else {
              throw new Error("Could not find an existing account matching those credentials in our database. Please ensure the user has signed up first.");
            }
          } else {
            userId = userData.id;
          }
        }
      }

      // Use crypto.randomUUID() if available, fallback to a manual UUID if not
      const tempId = userId || (typeof crypto !== 'undefined' && crypto.randomUUID 
        ? crypto.randomUUID() 
        : '00000000-0000-4000-8000-' + Math.random().toString(16).slice(2, 14).padStart(12, '0'));

      const targetTable = memberData.is_ec ? 'ec_member' : 'member';

      let oldGeneralMemberId: string | null = null;
      if (memberData.is_ec) {
        try {
          const { data: existingGeneral } = await supabase
            .from('member')
            .select('member_id')
            .eq('id', tempId)
            .maybeSingle();
          if (existingGeneral) {
            oldGeneralMemberId = existingGeneral.member_id;
          }
        } catch (e) {
          console.error("Error checking existing general member ID:", e);
        }
      }

      // Check if member already exists to preserve their member_id
      const { data: existingMember } = await supabase
        .from(targetTable)
        .select('member_id')
        .eq('id', tempId)
        .maybeSingle();

      const memberIdToUse = existingMember?.member_id || memberData.custom_member_id || await (async () => {
        if (memberData.is_ec) {
          // Generate an unused 3-digit member ID check in ec_member
          for (let attempt = 0; attempt < 500; attempt++) {
            const val = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
            const { data } = await supabase.from('ec_member').select('id').eq('member_id', val).maybeSingle();
            if (!data) return val;
          }
          return Math.floor(100 + Math.random() * 900).toString();
        } else {
          const prefix = "JMC";
          const digits = Math.floor(100000 + Math.random() * 900000).toString();
          return `${prefix}-${digits}`;
        }
      })();
      
      let upsertPayload: any = {
        id: tempId,
        full_name: memberData.full_name,
        class: memberData.class,
        section: memberData.section,
        roll: memberData.roll,
        email: finalEmail,
        email_address: finalEmail,
        phone: memberData.phone,
        member_id: memberIdToUse,
        verified: 'yes',
        payment_method: 'Manual (Admin)',
        school: 'St Joseph',
        updated_at: new Date().toISOString()
      };

      // Set is_ec in payload
      upsertPayload.is_ec = memberData.is_ec ? true : false;
      if (memberData.is_ec && memberData.department) {
        upsertPayload.department = memberData.department;
      }

      let { data, error } = await supabase
        .from(targetTable)
        .upsert(upsertPayload, { onConflict: 'id' })
        .select()
        .maybeSingle();
      
      if (error && error.message?.includes('column "is_ec"')) {
        // Fallback for older database versions without the is_ec column
        delete upsertPayload.is_ec;
        const retryRes = await supabase
          .from(targetTable)
          .upsert(upsertPayload, { onConflict: 'id' })
          .select()
          .single();
        data = retryRes.data;
        error = retryRes.error;
      }
      
      if (error) {
        // Specifically catch foreign key constraint errors
        if (error.code === '23503') {
          throw new Error("Database integrity error: Manual registration requires an existing Auth user's ID. If account creation failed, this record cannot be saved.");
        }
        throw error;
      }
      
      if (data && memberData.is_ec) {
        data = { ...data, is_ec: true };
        
        // If they had an old general member ID (e.g. "JMC-XXXXXX"), migrate their event participations
        // to the new 3-digit EC member ID before we overwrite/delete the old ID in the member table.
        if (oldGeneralMemberId && oldGeneralMemberId !== memberIdToUse) {
          try {
            console.log(`Migrating participations for user ${tempId} from old general ID ${oldGeneralMemberId} to new EC ID ${memberIdToUse}`);
            
            // Check if they actually have event participations
            const { data: participations } = await supabase
              .from('event_participation')
              .select('id')
              .eq('member_id', oldGeneralMemberId);

            if (participations && participations.length > 0) {
              // Create a temporary dummy row in the member table to satisfy the foreign key constraint
              // while we migrate event_participation rows to the new 3-digit ID
              const tempDummyId = '00000000-0000-4000-a000-000000000000';
              await supabase.from('member').upsert({
                id: tempDummyId,
                full_name: 'Temp Migration Dummy',
                member_id: memberIdToUse,
                verified: 'no'
              }, { onConflict: 'id' });

              // Perform the update of event_participation rows
              const { error: updateEPError } = await supabase
                .from('event_participation')
                .update({ member_id: memberIdToUse })
                .eq('member_id', oldGeneralMemberId);

              if (updateEPError) {
                console.error("Error updating event participations to new EC ID:", updateEPError);
              }

              // Delete the temporary dummy row from member table
              await supabase.from('member').delete().eq('id', tempDummyId);
            }
          } catch (migrateErr) {
            console.error("Failed migrating event participations to new EC ID:", migrateErr);
          }
        }

        // Instead of deleting the member record completely (which breaks foreign key constraints on event_participation),
        // we replace their general member unique ID (the 6-digit JMC ID) with the new 3-digit EC unique ID in the member table.
        // This effectively "deletes/replaces" their general member unique ID as requested, while keeping database integrity perfectly!
        try {
          const { error: syncError } = await supabase
            .from('member')
            .upsert({
              id: tempId,
              full_name: memberData.full_name,
              class: memberData.class,
              section: memberData.section,
              roll: memberData.roll,
              email: memberData.email,
              email_address: memberData.email,
              phone: memberData.phone || 'N/A',
              member_id: memberIdToUse, // the 3-digit ID
              verified: 'yes',
              is_ec: true,
              payment_method: 'Manual (Admin)',
              school: 'St Joseph',
              updated_at: new Date().toISOString()
            });
            
          if (syncError) {
            console.error("Failed to sync EC member to member table:", syncError);
          } else {
            console.log("Successfully synced 3-digit EC member details to the member table to preserve integrity.");
          }
        } catch (syncCatch) {
          console.error("Failed syncing EC details to standard member table:", syncCatch);
        }
      } else if (data && !memberData.is_ec) {
        // AUTOMATICALLY DELETE EC details if they are demoted back to standard
        try {
          const { error: delErr } = await supabase
            .from('ec_member')
            .delete()
            .eq('id', tempId);
          if (delErr) {
            console.error("Non-fatal error: failed to auto-delete EC member record during demotion:", delErr);
          }
        } catch (delCatch) {
          console.error("Failed to delete EC member during demotion:", delCatch);
        }
      }

      setMembers(prev => {
        // Remove standard/old records with standard or same ID or member_id to prevent duplicates!
        const filtered = (prev || []).filter(m => {
          if (!m) return false;
          const isSameId = String(m.id || '').toLowerCase() === String(tempId || '').toLowerCase();
          const isSameMemberId = String(m.member_id || '').toLowerCase() === String(memberIdToUse || '').toLowerCase();
          return !isSameId && !isSameMemberId;
        });
        return [data, ...filtered];
      });
      showToast("Member registered and verified successfully!", "success");

      // Log action
      await logActivity('ADD_MEMBER', `Member: ${memberData.full_name} (${memberIdToUse})`, `Registered member record into ${targetTable} table.`);

      // Send welcome email asynchronously without blocking the registration flow
      fetch('/api/admin/bulk-welcome-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ members: [{ email: data.email_address || data.email, fullName: data.full_name, memberId: data.member_id }] })
      }).catch(err => console.error('Failed to dispatch welcome email:', err));

      return data;
    } catch (err: any) {
      console.error('Error adding member:', err);
      const msg = err.message || "Failed to add member";
      showToast(msg, 'error');
      throw err;
    }
  };

  const handleMemberPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>, memberId: string) => {
    await handleFileUpload(e, undefined, async (url) => {
      try {
        const member = members.find(m => m.id === memberId);
        const isEc = member?.is_ec === true || (member?.member_id && /^\d{3}$/.test(member.member_id));
        const targetTable = isEc ? 'ec_member' : 'member';

        const { error } = await supabase
          .from(targetTable)
          .update({ photo_url: url })
          .eq('id', memberId);
        
        if (error) throw error;
        
        setMembers(prev => prev.map(m => m.id === memberId ? { ...m, photo_url: url } : m));
        showToast("Member photo updated successfully", "success");

        // Log action
        await logActivity('UPDATE_MEMBER_PHOTO', `Member: ${member?.full_name || 'Member'} (${member?.member_id || memberId})`, `Uploaded member photo URL to ${targetTable} table.`);
      } catch (err: any) {
        showToast(`Failed to update member photo: ${err.message}`, "error");
      }
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, path?: (string | number)[], callback?: (url: string) => void) => {
    if (!isSupabaseConfigured) {
      showToast("Database is not configured. File upload is disabled.", "error");
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;

    // Check if we are replacing an existing file
    let oldUrl: string | null = null;
    if (path) {
      setLocalContent((prev: any) => {
        let current = prev;
        for (let key of path) {
          current = current?.[key];
        }
        if (typeof current === 'string' && current.startsWith('http')) {
          oldUrl = current;
        }
        return prev;
      });
    }

    // Check file size (limit to 10MB for safety)
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      showToast("File is too large. Maximum size is 10MB.", "error");
      return;
    }

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      showToast("Only .jpg, .png, .webp and .pdf formats are allowed.", "error");
      return;
    }

    const uploadId = path ? path.join('-') : Math.random().toString(36).substr(2, 9);
    setUploading(uploadId);

    try {
      const nameParts = file.name.split('.');
      const extension = nameParts.length > 1 ? nameParts.pop() : 'png';
      const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${extension}`;

      const { data, error } = await supabase.storage
        .from('images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) {
        throw error;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(fileName);

      if (callback) {
        callback(publicUrl);
      }
      
      // Cleanup old file if it was replaced
      if (oldUrl) {
        await deleteFileFromStorage(oldUrl);
      }

      showToast("File uploaded successfully!", "success");
    } catch (error: any) {
      const errorMessage = error.message || error.error_description || "Unknown error";
      showToast(`Upload failed: ${errorMessage}. Ensure 'images' bucket exists and is public.`, "error");
    } finally {
      setUploading(null);
    }
  };

  useEffect(() => {
    if (activeTab === 'members' || activeTab === 'ec_members' || activeTab === 'food') {
      fetchMembers();
    }
  }, [activeTab, fetchMembers]);

  useEffect(() => {
    if (!authLoading && !user) {
      const currentPath = window.location.pathname + window.location.search;
      router.push('/login?redirect=' + encodeURIComponent(currentPath));
      return;
    }
    if (!authLoading && !isAdmin && user) {
       // Regular users get filtered by the component render logic below
    }
  }, [isAdmin, authLoading, user, router]);

  useEffect(() => {
    if (content) {
      const cloned = safeJsonClone(content);
      if (!cloned.resources || !Array.isArray(cloned.resources) || cloned.resources.length === 0) {
        cloned.resources = DEFAULT_CONTENT.resources || [];
      }
      if (!cloned.developers) {
        cloned.developers = DEFAULT_CONTENT.developers;
      }
      setLocalContent(cloned);
    }
  }, [content]);

  if (authLoading || contentLoading || (isAdmin && !localContent)) {
    return <AdminSkeleton />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center p-4">
        <div className="atmospheric-glow w-[600px] h-[600px] bg-red-500/5 -top-48 -left-24" />
        <div 
          className="max-w-md w-full p-12 rounded-[3rem] bg-white/[0.02] border border-white/10 backdrop-blur-3xl text-center space-y-8 relative z-10"
        >
          <div className="w-20 h-20 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center mx-auto">
            <ShieldAlert className="w-10 h-10 text-red-500" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-white font-display tracking-tight uppercase">Access Denied</h1>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed">
              You do not have administrative privileges to access this dashboard.
            </p>
          </div>
          <div className="p-4 bg-black/40 rounded-2xl text-[10px] font-mono text-zinc-500 text-left space-y-1">
            <div className="flex justify-between">
              <span>User:</span>
              <span className="text-zinc-300">{cleanDisplayEmail(user?.email) || 'Not Logged In'}</span>
            </div>
            <div className="flex justify-between">
              <span>Status:</span>
              <span className="text-amber-500 font-bold">{user ? 'Authenticated' : 'Guest'}</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <DashboardButton 
              label="Return Home" 
              onClick={() => router.push('/')}
              variant="secondary"
            />
            {!user && (
              <DashboardButton 
                label="Sign In" 
                onClick={() => {
                  const currentPath = window.location.pathname + window.location.search;
                  router.push('/login?redirect=' + encodeURIComponent(currentPath));
                }}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus('idle');
    try {
      await saveAllContent(localContent);
      
      // Dispatch custom event to let sub-panels (like event registration editor) save their state too
      if (typeof window !== 'undefined') {
        const saveEvent = new CustomEvent('admin-dashboard-save');
        window.dispatchEvent(saveEvent);
      }

      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);

      // Log Content Update Action
      await logActivity('UPDATE_SITE_CONTENT', 'Global Configuration', 'Updated and synced site configuration sections content through Admin Dashboard settings.');
    } catch (err) {
      console.error(err);
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const executeDelete = async () => {
    const { section, field, index, path } = confirmDelete;
    
    // Find the item to be deleted to check for images and DB references
    let itemToDelete: any = null;
    let fullList: any[] = [];
    
    if (path) {
      let current = localContent;
      for (let key of path) {
        current = current?.[key];
      }
      fullList = current || [];
      itemToDelete = fullList?.[index];
    } else {
      fullList = localContent?.[section]?.[field] || [];
      itemToDelete = fullList?.[index];
    }

    if (!itemToDelete) return;

    // 1. Storage Deletion
    const storageUrls = [];
    if (itemToDelete.image_url) storageUrls.push(itemToDelete.image_url);
    if (itemToDelete.imageUrl) storageUrls.push(itemToDelete.imageUrl);
    if (itemToDelete.photo_url) storageUrls.push(itemToDelete.photo_url);
    if (itemToDelete.avatar_url) storageUrls.push(itemToDelete.avatar_url);
    
    for (const url of storageUrls) {
      try {
        await deleteFileFromStorage(url);
      } catch (err) {
        console.warn("Storage deletion failed:", err);
      }
    }

    // 2. Database Deletion Sync (requested by user)
    // If we're deleting from panel, member_list, or events, check for DB counterparts
    if (isSupabaseConfigured) {
      try {
        // If it's a member (has member_id or specific email)
        const identifier = itemToDelete.member_id || itemToDelete.email || itemToDelete.email_address;
        if (identifier) {
          // Attempt to find by member_id first
          const { data: memberRecord } = await supabase
            .from('member')
            .select('id, member_id')
            .or(`member_id.eq.${identifier},email.eq.${identifier},email_address.eq.${identifier}`)
            .maybeSingle();

          if (memberRecord) {
            // Delete from member table
            await supabase.from('member').delete().eq('id', memberRecord.id);
            // Delete participation
            if (memberRecord.member_id) {
              await supabase.from('event_participation').delete().eq('member_id', memberRecord.member_id);
            }
          }
        }

        // If it's an event (has title and is in events section)
        if (section === 'events' || field === 'events') {
          const eventTitle = itemToDelete.title;
          if (eventTitle) {
            // Delete all participation records for this event
            await supabase
              .from('event_participation')
              .delete()
              .eq('event_name', eventTitle);
          }
        }

        // If it's an event participation item
        if (section === 'participation' || field === 'participation') {
           // We don't usually delete participation from JSON because it's DB-first
        }
      } catch (err) {
        console.warn("Database sync deletion failed:", err);
      }
    }

    // 3. State update
    if (path) {
      setLocalContent((prev: any) => produce(prev, (draft: any) => {
        let current = draft;
        for (let i = 0; i < path.length; i++) {
          if (i === path.length - 1) {
            if (Array.isArray(current[path[i]])) {
              current[path[i]].splice(index, 1);
            }
          } else {
            if (!current[path[i]]) current[path[i]] = {};
            current = current[path[i]];
          }
        }
      }));
    } else {
      setLocalContent((prev: any) => {
        const sectionData = prev[section] || {};
        const currentList = sectionData[field] || [];
        return {
          ...prev,
          [section]: {
            ...sectionData,
            [field]: currentList.filter((_: any, i: number) => i !== index)
          }
        };
      });
    }
  };

  const tabs = [
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'festival_calendar', label: 'Festival Calendar', icon: Clock },
    { id: 'notices', label: 'Notices', icon: Bell },
    { id: 'handouts', label: 'Session Handouts', icon: FileText },
    { id: 'resources_mgmt', label: 'Resources Library', icon: BookOpen },
    { id: 'participation', label: 'Participation', icon: Trophy },
    { id: 'articles', label: 'Articles', icon: BookOpen },
    { id: 'members', label: 'Members', icon: Award },
    { id: 'ec_members', label: 'EC Members', icon: Shield },
    { id: 'gallery', label: 'Gallery', icon: LayoutDashboard },
    { id: 'food', label: 'Food Management', icon: Utensils },
    { id: 'challenge', label: 'Challenge Problems', icon: HelpCircle },
    { id: 'ticket_purchase', label: 'Ticket Purchase', icon: Ticket },
    { id: 'email_confirmations', label: 'Email Logs', icon: Mail },
    { id: 'event_registrations', label: 'Unique Registrants', icon: Users },
    { id: 'ca_participants', label: 'CA Participants', icon: Tag },
    { id: 'inter_reg_config', label: 'Inter Config', icon: SlidersHorizontal },
    { id: 'statistics', label: 'Statistics', icon: PieChart },
    ...(isSuperAdmin ? [
      { id: 'home', label: 'Home', icon: LayoutDashboard },
      { id: 'about', label: 'About', icon: FileText },
      { id: 'panel', label: 'Panel', icon: Users },
      { id: 'developers', label: 'Developers Page', icon: Code2 },
      { id: 'support', label: 'Support', icon: ShieldAlert },
      { id: 'super_admin', label: 'Super Admin', icon: Shield },
      { id: 'audit_logs', label: 'Audit Logs', icon: History },
      { id: 'site', label: 'Site Config', icon: Settings },
    ] : [])
  ];

  return (
    <MotionConfig reducedMotion="always" transition={{ duration: 0 }}>
      <div className="admin-dashboard-no-anim min-h-screen">
        <style dangerouslySetInnerHTML={{ __html: `
          .admin-dashboard-no-anim,
          .admin-dashboard-no-anim *:not(.animate-spin),
          .admin-dashboard-no-anim *:not(.animate-spin)::before,
          .admin-dashboard-no-anim *:not(.animate-spin)::after {
            animation: none !important;
            animation-duration: 0s !important;
            animation-delay: 0s !important;
            transition: none !important;
            transition-duration: 0s !important;
            transition-delay: 0s !important;
          }
        `}} />
        <DashboardLayout 
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onSave={handleSave}
          onReset={() => setLocalContent(content)}
          saving={isSaving}
          saveSuccess={saveStatus === 'success'}
          isSupabaseConfigured={isSupabaseConfigured}
          logoUrl={localContent?.site?.logoUrl}
          isSuperAdmin={isSuperAdmin}
          tabs={tabs}
        >
          {SUPER_ADMIN_TABS.has(activeTab) && !isSuperAdmin ? (
            <div className="min-h-[480px] flex items-center justify-center p-4">
              <div className="max-w-md w-full p-8 lg:p-10 rounded-3xl bg-zinc-950/90 border border-purple-500/20 text-center space-y-6 shadow-2xl">
                <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/30 rounded-2xl flex items-center justify-center mx-auto text-purple-400">
                  <Shield className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full inline-block mb-3">
                    Super Admin Only
                  </span>
                  <h2 className="text-2xl font-bold text-white tracking-tight mb-2">Super Admin Access Denied</h2>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                    Only verified Super Administrators can access the Super Admin Dashboard and system configuration pages.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <DashboardButton 
                    label="Back to Admin Dashboard" 
                    onClick={() => handleTabChange('events')}
                    variant="primary"
                  />
                  <DashboardButton 
                    label="Return Home" 
                    onClick={() => router.push('/')}
                    variant="secondary"
                  />
                </div>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'home' && isSuperAdmin && (
                <DashboardHomeSection 
                  data={localContent?.home}
                  updateField={(field, val) => updateField('home', field, val)}
                  updateListItem={(field, index, val) => updateListItem('home', field, index, val)}
                  addListItem={(field, newItem) => addListItem('home', field, newItem)}
                  removeListItem={(field, index) => removeListItem('home', field, index)}
                  uploading={uploading}
                  handleFileUpload={handleFileUpload}
                  shouldReduceGfx={shouldReduceGfx}
                />
              )}

          {activeTab === 'participation' && (
            <div key="participation" className="space-y-8">
              <EventParticipation isSuperAdmin={isSuperAdmin} />
            </div>
          )}

        {activeTab === 'about' && isSuperAdmin && (
          <DashboardAboutSection 
            data={localContent?.about}
            updateField={(field, val) => updateField('about', field, val)}
            updateListItem={(field, index, val) => updateListItem('about', field, index, val)}
            addListItem={(field, newItem) => addListItem('about', field, newItem)}
            removeListItem={(field, index) => removeListItem('about', field, index)}
            shouldReduceGfx={shouldReduceGfx}
          />
        )}

        {activeTab === 'events' && (
          <DashboardEventsSection 
            data={localContent?.events}
            registrationData={localContent?.registration}
            interSegmentsData={localContent?.interSegments}
            festivalCalendarData={localContent?.festivalCalendar}
            updateField={(field, val) => updateField('events', field, val)}
            updateListItem={(field, index, val) => updateListItem('events', field, index, val)}
            addListItem={(field, newItem) => addListItem('events', field, newItem)}
            removeListItem={(field, index) => removeListItem('events', field, index)}
            updateRegistrationField={(field, val) => updateField('registration', field, val)}
            updateInterSegments={(newSegments) => setLocalContent((prev: any) => ({ ...prev, interSegments: newSegments }))}
            updateFestivalCalendar={(newCal) => setLocalContent((prev: any) => ({ ...prev, festivalCalendar: newCal }))}
            uploading={uploading}
            handleFileUpload={handleFileUpload}
            shouldReduceGfx={shouldReduceGfx}
          />
        )}

        {activeTab === 'festival_calendar' && (
          <DashboardEventsSection 
            data={localContent?.events}
            registrationData={localContent?.registration}
            interSegmentsData={localContent?.interSegments}
            festivalCalendarData={localContent?.festivalCalendar}
            initialTab="calendar"
            updateField={(field, val) => updateField('events', field, val)}
            updateListItem={(field, index, val) => updateListItem('events', field, index, val)}
            addListItem={(field, newItem) => addListItem('events', field, newItem)}
            removeListItem={(field, index) => removeListItem('events', field, index)}
            updateRegistrationField={(field, val) => updateField('registration', field, val)}
            updateInterSegments={(newSegments) => setLocalContent((prev: any) => ({ ...prev, interSegments: newSegments }))}
            updateFestivalCalendar={(newCal) => setLocalContent((prev: any) => ({ ...prev, festivalCalendar: newCal }))}
            uploading={uploading}
            handleFileUpload={handleFileUpload}
            shouldReduceGfx={shouldReduceGfx}
          />
        )}

        {activeTab === 'notices' && (
          <DashboardNoticesSection 
            data={localContent?.notices}
            updateField={(field, val) => updateField('notices', field, val)}
            updateListItem={(field, index, val) => updateListItem('notices', field, index, val)}
            addListItem={(field, newItem) => addListItem('notices', field, newItem)}
            removeListItem={(field, index) => removeListItem('notices', field, index)}
            shouldReduceGfx={shouldReduceGfx}
            uploading={uploading}
            handleFileUpload={handleFileUpload}
          />
        )}

        {activeTab === 'handouts' && (
          <DashboardHandoutsSection 
            data={localContent?.handouts || { title: 'Session Handouts', description: 'Access resources and official handouts for club weekly sessions.', sessions: [] }}
            updateField={(field, val) => updateField('handouts', field, val)}
            updateListItem={(field, index, val) => updateListItem('handouts', field, index, val)}
            addListItem={(field, newItem) => addListItem('handouts', field, newItem)}
            removeListItem={(field, index) => removeListItem('handouts', field, index)}
            shouldReduceGfx={shouldReduceGfx}
            uploading={uploading}
            handleFileUpload={handleFileUpload}
          />
        )}

        {activeTab === 'resources_mgmt' && (
          <DashboardResourcesSection 
            resources={localContent?.resources || []}
            updateResources={(newRes) => {
              setLocalContent((prev: any) => ({
                ...prev,
                resources: newRes
              }));
            }}
            shouldReduceGfx={shouldReduceGfx}
            uploading={uploading}
            handleFileUpload={handleFileUpload}
          />
        )}

        {activeTab === 'panel' && isSuperAdmin && (
          <DashboardPanelSection 
            data={localContent?.panel}
            updateField={(field, val) => updateField('panel', field, val)}
            updateListItem={(field, index, val) => updateListItem('panel', field, index, val)}
            addListItem={(field, newItem) => addListItem('panel', field, newItem)}
            removeListItem={(field, index) => removeListItem('panel', field, index)}
            updateDeepListItem={updateDeepListItem}
            addDeepListItem={addDeepListItem}
            removeDeepListItem={removeDeepListItem}
            uploading={uploading}
            handleFileUpload={handleFileUpload}
            shouldReduceGfx={shouldReduceGfx}
          />
        )}

        {activeTab === 'gallery' && (
          <DashboardGallerySection 
            data={localContent?.gallery_page}
            updateField={(field, val) => updateField('gallery_page', field, val)}
            uploading={uploading}
            handleFileUpload={handleFileUpload}
            shouldReduceGfx={shouldReduceGfx}
          />
        )}

        {activeTab === 'articles' && (
          <DashboardArticlesSection 
            uploading={uploading}
            handleFileUpload={handleFileUpload}
          />
        )}

        {activeTab === 'members' && (
          <DashboardMemberManagementSection 
            members={members}
            loadingMembers={loadingMembers}
            memberError={memberError}
            fetchMembers={fetchMembers}
            toggleVerified={toggleVerified}
            deleteMember={deleteMember}
            addMember={addMember}
            handleMemberPhotoUpload={handleMemberPhotoUpload}
            uploading={uploading}
            shouldReduceGfx={shouldReduceGfx}
            isDeletingMember={isDeletingMember}
            isSuperAdmin={isSuperAdmin}
          />
        )}

        {activeTab === 'ec_members' && (
          <DashboardEcMemberManagementSection 
            members={members}
            loadingMembers={loadingMembers}
            memberError={memberError}
            fetchMembers={fetchMembers}
            toggleVerified={toggleVerified}
            deleteMember={deleteMember}
            addMember={addMember}
            handleMemberPhotoUpload={handleMemberPhotoUpload}
            uploading={uploading}
            shouldReduceGfx={shouldReduceGfx}
            isDeletingMember={isDeletingMember}
            isSuperAdmin={isSuperAdmin}
          />
        )}

        {activeTab === 'food' && (
          <FoodManagementSection 
            members={members}
            shouldReduceGfx={shouldReduceGfx}
          />
        )}

        {activeTab === 'challenge' && (
          <ChallengeManagementSection 
            data={localContent}
            updateField={(field, val) => {
              setLocalContent((prev: any) => ({
                ...prev,
                [field]: val
              }));
              saveAllContent({
                ...localContent,
                [field]: val
              });
            }}
            shouldReduceGfx={shouldReduceGfx}
          />
        )}

        {activeTab === 'email_confirmations' && (
          <EmailConfirmationsSection />
        )}

        {activeTab === 'event_registrations' && (
          <EventRegistrationsSection />
        )}

        {activeTab === 'ca_participants' && (
          <CaParticipantsSection />
        )}

        {activeTab === 'inter_reg_config' && (
          <div
            key="inter_reg_config"
            className="space-y-8"
          >
            <DashboardSection
              title="Inter-School Event Registration Parameters Editor"
              description="Customize payment guidelines, bKash receiver, selective Campus Ambassador (CA) codes, and event segment price points."
              icon={SlidersHorizontal}
            >
              <InterEventRegistrationConfigEditor showToast={showToast} />
            </DashboardSection>
          </div>
        )}

        {activeTab === 'ticket_purchase' && (
          <TicketPurchaseSection isSuperAdmin={isSuperAdmin} />
        )}

        {activeTab === 'statistics' && (
          <StatisticsSection />
        )}

        {activeTab === 'support' && isSuperAdmin && (
          <div
            key="support"
            className="space-y-8"
          >
            <SupportManagement />
          </div>
        )}

        {(activeTab === 'super_admin' || activeTab === 'super-admin') && isSuperAdmin && (
          <div
            key="super_admin"
            className="space-y-8"
          >
            <SuperAdminPanel isSuperAdmin={isSuperAdmin} />
          </div>
        )}

        {activeTab === 'audit_logs' && isSuperAdmin && (
          <DashboardAuditLogsSection 
            supabase={supabase}
            shouldReduceGfx={shouldReduceGfx}
          />
        )}

        {activeTab === 'developers' && isSuperAdmin && (
          <DashboardDevelopersSection 
            data={localContent?.developers || DEFAULT_CONTENT.developers}
            updateSaminField={(field, val) => updateNestedField('developers', 'samin', field, val)}
            updateSupportingField={(index, field, val) => {
              setLocalContent((prev: any) => {
                const currentDevs = prev?.developers || DEFAULT_CONTENT.developers || {};
                const currentSupporting = [...(currentDevs.supporting || DEFAULT_CONTENT.developers.supporting)];
                if (currentSupporting[index]) {
                  currentSupporting[index] = {
                    ...currentSupporting[index],
                    [field]: val
                  };
                }
                return {
                  ...prev,
                  developers: {
                    ...currentDevs,
                    supporting: currentSupporting
                  }
                };
              });
            }}
            uploading={uploading}
            handleFileUpload={handleFileUpload}
            shouldReduceGfx={shouldReduceGfx}
          />
        )}

        {activeTab === 'site' && isSuperAdmin && (
          <DashboardSiteSection 
            data={localContent?.site}
            contactData={localContent?.contact}
            registrationData={localContent?.registration}
            updateField={(field, val) => updateField('site', field, val)}
            updateContactField={(field, val) => updateField('contact', field, val)}
            updateContactNestedField={(sub, field, val) => updateNestedField('contact', sub, field, val)}
            updateRegistrationField={(field, val) => updateField('registration', field, val)}
            uploading={uploading}
            handleFileUpload={handleFileUpload}
            shouldReduceGfx={shouldReduceGfx}
            seedDatabase={seedDatabase}
            supabase={supabase}
          />
        )}
            </>
          )}

        <ConfirmModal
          isOpen={confirmDelete.isOpen}
          title="Confirm Deletion"
          message="Are you sure you want to remove this item? This action cannot be undone."
          onConfirm={executeDelete}
          onCancel={() => setConfirmDelete(prev => ({ ...prev, isOpen: false }))}
          confirmLabel="Delete"
          type="danger"
        />
      </DashboardLayout>
      </div>
    </MotionConfig>
  );
};

export default AdminDashboard;
