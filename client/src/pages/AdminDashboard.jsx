import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Home, Newspaper, Users, Settings, Plus, Edit, Trash2,
  BarChart3, TrendingUp, Bell, Menu, X, ShieldCheck,
  ArrowUpRight, ArrowDownRight, Eye, Zap, Search,
  ChevronDown, MoreVertical, CheckCircle, AlertCircle,
  LogOut, Filter, Download, RefreshCw, Star, Globe,
  UserCheck, UserX, Crown, Shield, User, Ban,
  MessageSquare, Activity, Clock, Tag, Upload,
  ToggleLeft, ToggleRight, ChevronRight, ChevronLeft,
  Layers, PieChart, Check, AlertTriangle, Info,
  FileText, Bookmark, ThumbsUp, ThumbsDown, Loader,
  Hash, Calendar, Image, Link2, Save, Send
} from 'lucide-react';
import { newsAPI, adminAPI, categoryAPI, commentAPI, uploadAPI } from '../services/api';

/* ──────────────────────────────────────────
   CSS
────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink:     #0a0a0b;
    --ink2:    #141418;
    --ink3:    #1e1e24;
    --cream:   #f5f0e8;
    --cream2:  #ede8df;
    --rust:    #c84b2f;
    --rust2:   #e8593a;
    --rust3:   rgba(200,75,47,0.12);
    --gold:    #d4a843;
    --green:   #16a34a;
    --green2:  rgba(22,163,74,0.12);
    --red:     #dc2626;
    --red2:    rgba(220,38,38,0.10);
    --blue:    #2563eb;
    --blue2:   rgba(37,99,235,0.10);
    --muted:   #6b6460;
    --muted2:  #9b9490;
    --border:  #ddd8d0;
    --border2: #e8e3db;
    --surface: #ffffff;
    --bg:      #f0ebe2;
    --sidebar-w: 256px;
    --sidebar-w-sm: 64px;
  }

  html { font-size: 16px; }
  body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--ink); }

  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  /* LAYOUT */
  .ad-layout { display: flex; height: 100vh; overflow: hidden; background: var(--bg); }

  /* SIDEBAR */
  .ad-sidebar {
    width: var(--sidebar-w); background: var(--ink); display: flex;
    flex-direction: column; transition: width 0.28s cubic-bezier(0.4,0,0.2,1);
    overflow: hidden; flex-shrink: 0; height: 100vh; position: sticky; top: 0;
  }
  .ad-sidebar.collapsed { width: var(--sidebar-w-sm); }

  .ad-sidebar-logo {
    height: 60px; display: flex; align-items: center;
    padding: 0 18px; border-bottom: 1px solid rgba(255,255,255,0.06);
    justify-content: space-between; flex-shrink: 0; gap: 10px;
  }

  .ad-nav { flex: 1; padding: 10px 0; overflow-y: auto; overflow-x: hidden; }
  .ad-nav-section {
    font-family: 'DM Sans'; font-size: 0.58rem; font-weight: 700;
    letter-spacing: 0.2em; text-transform: uppercase;
    color: rgba(255,255,255,0.2); padding: 14px 18px 6px;
    white-space: nowrap; overflow: hidden;
  }

  .ad-nav-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 18px; font-family: 'DM Sans'; font-size: 0.82rem; font-weight: 500;
    color: rgba(255,255,255,0.42); text-decoration: none; cursor: pointer;
    background: none; border: none; width: 100%; transition: all 0.15s;
    white-space: nowrap; border-left: 2px solid transparent; position: relative;
  }
  .ad-nav-item:hover { color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.04); }
  .ad-nav-item.active { color: #fff; border-left-color: var(--rust); background: var(--rust3); }
  .ad-nav-item .nav-icon { flex-shrink: 0; width: 18px; display: flex; align-items: center; justify-content: center; }

  .ad-nav-badge {
    margin-left: auto; min-width: 18px; height: 18px;
    background: var(--rust); color: #fff; border-radius: 9px;
    font-size: 0.58rem; font-weight: 700; display: flex;
    align-items: center; justify-content: center; padding: 0 5px;
    flex-shrink: 0;
  }

  /* MAIN */
  .ad-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

  /* TOPBAR */
  .ad-topbar {
    background: var(--surface); border-bottom: 1px solid var(--border);
    padding: 0 24px; height: 60px; display: flex; align-items: center;
    gap: 14px; flex-shrink: 0; z-index: 10;
  }

  /* CONTENT */
  .ad-content { flex: 1; overflow-y: auto; padding: 24px; }

  /* CARDS */
  .ad-card {
    background: var(--surface); border: 1px solid var(--border);
    overflow: hidden;
  }
  .ad-card-header {
    padding: 16px 20px; border-bottom: 1px solid var(--border2);
    display: flex; align-items: center; gap: 12;
  }

  /* STAT CARDS */
  .ad-stat {
    background: var(--surface); border: 1px solid var(--border);
    border-top: 3px solid transparent; padding: 20px;
    position: relative; overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .ad-stat:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(0,0,0,0.07); }

  /* TABLE */
  .ad-table { width: 100%; border-collapse: collapse; }
  .ad-table th {
    font-size: 0.62rem; font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--muted); padding: 11px 16px;
    background: #faf7f2; border-bottom: 1px solid var(--border); text-align: left;
    white-space: nowrap;
  }
  .ad-table td {
    padding: 13px 16px; border-bottom: 1px solid var(--border2);
    vertical-align: middle; font-size: 0.84rem; color: var(--ink);
  }
  .ad-table tr:last-child td { border-bottom: none; }
  .ad-table tbody tr { transition: background 0.12s; }
  .ad-table tbody tr:hover { background: #faf7f2; }

  /* INPUTS */
  .ad-input {
    width: 100%; font-family: 'DM Sans'; font-size: 0.86rem; color: var(--ink);
    padding: 9px 13px; border: 1.5px solid var(--border); background: var(--cream);
    outline: none; transition: border-color 0.2s, background 0.2s;
  }
  .ad-input:focus { border-color: var(--rust); background: #fff; }
  .ad-input::placeholder { color: var(--muted2); }

  .ad-textarea {
    width: 100%; font-family: 'DM Sans'; font-size: 0.86rem; color: var(--ink);
    padding: 9px 13px; border: 1.5px solid var(--border); background: var(--cream);
    outline: none; transition: border-color 0.2s, background 0.2s;
    resize: vertical; min-height: 80px;
  }
  .ad-textarea:focus { border-color: var(--rust); background: #fff; }
  .ad-textarea::placeholder { color: var(--muted2); }

  .ad-select {
    width: 100%; font-family: 'DM Sans'; font-size: 0.86rem; color: var(--ink);
    padding: 9px 32px 9px 13px; border: 1.5px solid var(--border); background: var(--cream);
    outline: none; appearance: none; cursor: pointer; transition: border-color 0.2s;
  }
  .ad-select:focus { border-color: var(--rust); }

  /* BUTTONS */
  .ad-btn {
    font-family: 'DM Sans'; font-size: 0.74rem; font-weight: 700;
    letter-spacing: 0.08em; text-transform: uppercase;
    padding: 9px 18px; border: none; cursor: pointer;
    display: inline-flex; align-items: center; gap: 6px;
    transition: all 0.16s; white-space: nowrap;
  }
  .ad-btn-primary { background: var(--rust); color: #fff; }
  .ad-btn-primary:hover { background: var(--rust2); }
  .ad-btn-dark { background: var(--ink); color: #fff; }
  .ad-btn-dark:hover { background: var(--ink2); }
  .ad-btn-ghost {
    background: transparent; color: var(--muted);
    border: 1.5px solid var(--border);
  }
  .ad-btn-ghost:hover { color: var(--ink); border-color: var(--ink); background: transparent; }
  .ad-btn-danger { background: var(--red); color: #fff; }
  .ad-btn-danger:hover { background: #b91c1c; }
  .ad-btn-success { background: var(--green); color: #fff; }
  .ad-btn-success:hover { background: #15803d; }
  .ad-btn-sm { padding: 6px 12px; font-size: 0.68rem; }
  .ad-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  /* ICON BTN */
  .ad-icon-btn {
    background: transparent; border: 1.5px solid var(--border);
    padding: 6px; cursor: pointer; color: var(--muted);
    display: inline-flex; align-items: center; justify-content: center;
    transition: all 0.15s;
  }
  .ad-icon-btn:hover { background: var(--ink); color: #fff; border-color: var(--ink); }
  .ad-icon-btn.danger:hover { background: var(--red); border-color: var(--red); color: #fff; }
  .ad-icon-btn.success:hover { background: var(--green); border-color: var(--green); color: #fff; }
  .ad-icon-btn.warning:hover { background: var(--gold); border-color: var(--gold); color: #fff; }

  /* BADGES */
  .ad-badge {
    font-size: 0.6rem; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; padding: 2px 8px;
    border: 1.5px solid; white-space: nowrap; display: inline-block;
  }
  .ad-badge-default { color: var(--muted); border-color: var(--border); }
  .ad-badge-red { color: var(--red); border-color: rgba(220,38,38,0.3); background: var(--red2); }
  .ad-badge-green { color: var(--green); border-color: rgba(22,163,74,0.3); background: var(--green2); }
  .ad-badge-gold { color: #a07828; border-color: rgba(212,168,67,0.4); background: rgba(212,168,67,0.1); }
  .ad-badge-blue { color: var(--blue); border-color: rgba(37,99,235,0.3); background: var(--blue2); }
  .ad-badge-rust { color: var(--rust); border-color: rgba(200,75,47,0.3); background: var(--rust3); }

  /* METER */
  .ad-meter-track { height: 4px; background: var(--border2); overflow: hidden; border-radius: 2px; }
  .ad-meter-fill  { height: 100%; transition: width 0.6s ease; border-radius: 2px; }

  /* MODAL */
  .ad-modal-bg {
    position: fixed; inset: 0; z-index: 900;
    background: rgba(10,10,11,0.65); backdrop-filter: blur(6px);
    display: flex; align-items: center; justify-content: center; padding: 20px;
  }
  @keyframes modalIn {
    from { opacity:0; transform: scale(0.96) translateY(10px); }
    to   { opacity:1; transform: scale(1) translateY(0); }
  }
  .ad-modal { animation: modalIn 0.22s ease forwards; background: #fff; }

  /* TOAST */
  @keyframes toastIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .ad-toast {
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    background: var(--ink); color: #fff;
    padding: 13px 20px; display: flex; align-items: center; gap: 9px;
    font-size: 0.8rem; font-weight: 600;
    border-left: 3px solid var(--rust);
    box-shadow: 0 12px 36px rgba(0,0,0,0.22);
    animation: toastIn 0.28s ease;
  }

  /* SPARKBAR */
  .ad-spark { display: flex; align-items: flex-end; gap: 2px; height: 28px; }
  .ad-spark span {
    flex: 1; border-radius: 1px; min-height: 3px; transition: background 0.2s;
  }

  /* CHART BARS */
  .ad-chart-bar-wrap { display: flex; flex-direction: column; align-items: center; gap: 5px; }
  .ad-chart-bar-track { flex: 1; display: flex; align-items: flex-end; }
  .ad-chart-bar { width: 100%; border-radius: 2px 2px 0 0; transition: height 0.6s ease; }

  /* AVATAR */
  .ad-avatar {
    width: 32px; height: 32px; border-radius: 50%; display: flex;
    align-items: center; justify-content: center;
    font-weight: 700; font-size: 0.8rem; flex-shrink: 0; overflow: hidden;
  }

  /* ROLE PILL */
  .ad-role {
    font-size: 0.6rem; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; padding: 2px 8px; border-radius: 10px;
    display: inline-flex; align-items: center; gap: 4px;
  }
  .role-admin  { background: rgba(200,75,47,0.12); color: var(--rust); }
  .role-editor { background: rgba(212,168,67,0.12); color: #a07828; }
  .role-user   { background: rgba(107,100,96,0.1); color: var(--muted); }

  /* STATUS DOT */
  .ad-status-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
  .dot-active   { background: var(--green); box-shadow: 0 0 0 2px rgba(22,163,74,0.2); }
  .dot-inactive { background: var(--muted2); }
  .dot-pending  { background: var(--gold); box-shadow: 0 0 0 2px rgba(212,168,67,0.2); }

  /* TABS */
  .ad-tabs { display: flex; border-bottom: 2px solid var(--border2); gap: 0; }
  .ad-tab {
    padding: 11px 20px; font-size: 0.76rem; font-weight: 600;
    letter-spacing: 0.04em; text-transform: uppercase;
    color: var(--muted); cursor: pointer; background: none; border: none;
    border-bottom: 2px solid transparent; margin-bottom: -2px;
    transition: all 0.15s; white-space: nowrap;
  }
  .ad-tab.active { color: var(--rust); border-bottom-color: var(--rust); }
  .ad-tab:hover:not(.active) { color: var(--ink); }

  /* TOGGLE */
  .ad-toggle {
    width: 36px; height: 20px; border-radius: 10px; cursor: pointer;
    position: relative; transition: background 0.2s; border: none; flex-shrink: 0;
  }
  .ad-toggle::after {
    content: ''; position: absolute; top: 2px; width: 16px; height: 16px;
    border-radius: 50%; background: #fff;
    transition: left 0.2s; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  }
  .ad-toggle.on { background: var(--green); }
  .ad-toggle.on::after { left: 18px; }
  .ad-toggle.off { background: var(--border); }
  .ad-toggle.off::after { left: 2px; }

  /* SEARCH */
  .ad-search-wrap { position: relative; }
  .ad-search-wrap input { padding-left: 34px; }
  .ad-search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--muted2); pointer-events: none; }

  /* GRID */
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-2-1 { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; }

  /* UTILITY */
  .flex { display: flex; } .flex-col { flex-direction: column; }
  .items-center { align-items: center; } .justify-between { justify-content: space-between; }
  .gap-2 { gap: 8px; } .gap-3 { gap: 12px; } .gap-4 { gap: 16px; }
  .mb-4 { margin-bottom: 16px; } .mb-6 { margin-bottom: 24px; }
  .mt-4 { margin-top: 16px; }
  .text-muted { color: var(--muted); } .text-sm { font-size: 0.8rem; }
  .font-bold { font-weight: 700; } .uppercase { text-transform: uppercase; }
  .truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  /* LOADING SPINNER */
  @keyframes spin { to { transform: rotate(360deg); } }
  .ad-spinner { animation: spin 0.8s linear infinite; }

  /* EMPTY STATE */
  .ad-empty {
    padding: 48px 24px; text-align: center;
    color: var(--muted); font-size: 0.88rem;
  }
  .ad-empty svg { margin: 0 auto 12px; opacity: 0.25; display: block; }

  /* SECTION LABEL */
  .ad-section-label {
    font-size: 0.62rem; font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--muted); margin-bottom: 6px;
    display: block;
  }

  /* FACT CHECK CARD */
  .ad-fc-card {
    border: 1.5px solid var(--border2); padding: 16px; background: var(--surface);
    transition: border-color 0.15s;
  }
  .ad-fc-card:hover { border-color: var(--rust); }

  /* ACTIVITY ITEM */
  .ad-activity-item {
    display: flex; align-items: flex-start; gap: 12px;
    padding: 12px 0; border-bottom: 1px solid var(--border2);
  }
  .ad-activity-item:last-child { border-bottom: none; }

  /* NOTIF ITEM */
  .ad-notif-item {
    display: flex; align-items: flex-start; gap: 12px;
    padding: 14px 20px; border-bottom: 1px solid var(--border2);
    transition: background 0.12s; cursor: pointer;
  }
  .ad-notif-item:hover { background: #faf7f2; }
  .ad-notif-item.unread { background: rgba(200,75,47,0.04); }

  /* PAGINATION */
  .ad-page-btn {
    width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;
    border: 1.5px solid var(--border); background: transparent;
    font-size: 0.78rem; font-weight: 600; cursor: pointer; color: var(--muted);
    transition: all 0.15s;
  }
  .ad-page-btn.active { background: var(--ink); color: #fff; border-color: var(--ink); }
  .ad-page-btn:hover:not(.active) { border-color: var(--ink); color: var(--ink); }

  /* ANALYTICS CHART */
  .ad-bar-chart { display: flex; align-items: flex-end; gap: 6px; height: 120px; }
  .ad-bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .ad-bar-fill { width: 100%; border-radius: 2px 2px 0 0; transition: height 0.5s ease; }
  .ad-bar-label { font-size: 0.58rem; color: var(--muted2); text-transform: uppercase; letter-spacing: 0.06em; }

  /* PIE */
  .ad-pie-legend { display: flex; flex-direction: column; gap: 8px; }
  .ad-pie-legend-item { display: flex; align-items: center; gap: 8px; font-size: 0.78rem; }
  .ad-pie-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }

  /* CATEGORY ROW */
  .ad-cat-row {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 0; border-bottom: 1px solid var(--border2);
  }
  .ad-cat-row:last-child { border-bottom: none; }

  @media (max-width: 1100px) {
    .grid-4 { grid-template-columns: repeat(2, 1fr); }
    .grid-3 { grid-template-columns: repeat(2, 1fr); }
    .grid-2-1 { grid-template-columns: 1fr; }
  }
  @media (max-width: 700px) {
    .grid-4, .grid-3, .grid-2 { grid-template-columns: 1fr; }
    .ad-topbar { padding: 0 14px; }
    .ad-content { padding: 14px; }
  }
`;

/* ──────────────────────────────────────────
   CONSTANTS
────────────────────────────────────────── */
const CATEGORIES = ['Politics', 'Business', 'Sports', 'Technology', 'Entertainment', 'Health', 'Fact Check', 'World'];

const ROLES = ['user', 'editor', 'admin'];

const ROLE_COLORS = { admin: 'role-admin', editor: 'role-editor', user: 'role-user' };

const ROLE_ICONS = { admin: Crown, editor: Shield, user: User };

const NAV = [
  { section: 'Main' },
  { icon: Home,        label: 'Dashboard',    id: 'dashboard' },
  { icon: Newspaper,   label: 'Articles',     id: 'articles' },
  { icon: BarChart3,   label: 'Analytics',    id: 'analytics' },
  { section: 'Moderation' },
  { icon: ShieldCheck, label: 'Fact Check',   id: 'factcheck', badge: 4 },
  { icon: MessageSquare, label: 'Comments',   id: 'comments', badge: 12 },
  { section: 'People' },
  { icon: Users,       label: 'Users',        id: 'users' },
  { icon: Crown,       label: 'Roles',        id: 'roles' },
  { section: 'System' },
  { icon: Bell,        label: 'Notifications',id: 'notifs', badge: 3 },
  { icon: Settings,    label: 'Settings',     id: 'settings' },
];

/* fallback static data if API unavailable */
const FALLBACK_ARTICLES = [
  { _id: '1', title: 'Historic Win: India Clinches T20 World Cup in Thrilling Finale', category: 'Sports', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=200&q=60', createdAt: '2024-10-25', author: { name: 'Rahul Sharma' }, credibilityScore: 99, isFeatured: true, isLive: true, views: 12400, isPublished: true },
  { _id: '2', title: 'Union Budget 2024: Focus on Infrastructure and Green Energy', category: 'Politics', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=200&q=60', createdAt: '2024-10-24', author: { name: 'Priya Verma' }, credibilityScore: 96, isFeatured: false, isLive: false, views: 8100, isPublished: true },
  { _id: '3', title: 'Chandrayaan-4: ISRO Confirms Next Lunar Mission by 2025', category: 'Technology', image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=200&q=60', createdAt: '2024-10-23', author: { name: 'Science Desk' }, credibilityScore: 98, isFeatured: false, isLive: false, views: 6700, isPublished: true },
  { _id: '4', title: 'Sensex Surges 800 Points: Markets Rally Post Budget', category: 'Business', image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=200&q=60', createdAt: '2024-10-23', author: { name: 'Economic Bureau' }, credibilityScore: 94, isFeatured: false, isLive: true, views: 5300, isPublished: true },
  { _id: '5', title: 'Bollywood Blockbuster Breaks OTT Records Worldwide', category: 'Entertainment', image: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&w=200&q=60', createdAt: '2024-10-22', author: { name: 'Film Correspondent' }, credibilityScore: 88, isFeatured: false, isLive: false, views: 9200, isPublished: false },
];

const FALLBACK_USERS = [
  { _id: 'u1', name: 'Arjun Mehta', email: 'arjun@example.com', role: 'admin', isActive: true, createdAt: '2024-01-10', savedArticles: [1,2] },
  { _id: 'u2', name: 'Priya Singh', email: 'priya@example.com', role: 'editor', isActive: true, createdAt: '2024-02-18', savedArticles: [1] },
  { _id: 'u3', name: 'Ravi Kumar', email: 'ravi@example.com', role: 'user', isActive: true, createdAt: '2024-03-05', savedArticles: [] },
  { _id: 'u4', name: 'Sneha Rao', email: 'sneha@example.com', role: 'user', isActive: false, createdAt: '2024-04-22', savedArticles: [3] },
  { _id: 'u5', name: 'Vikram Nair', email: 'vikram@example.com', role: 'editor', isActive: true, createdAt: '2024-05-14', savedArticles: [] },
];

const FALLBACK_STATS = {
  totalArticles: 1284, totalViews: 84200, factChecks: 342, pendingReview: 7,
  totalUsers: 4820, newUsersToday: 23, activeUsers: 3120, bannedUsers: 12,
};

const MOCK_NOTIFS = [
  { id: 1, type: 'fact', msg: 'Article #142 flagged for fact-check review', time: '5m ago', unread: true },
  { id: 2, type: 'user', msg: 'New user registered: vikram@example.com', time: '18m ago', unread: true },
  { id: 3, type: 'comment', msg: '3 comments pending moderation on Sports articles', time: '1h ago', unread: true },
  { id: 4, type: 'system', msg: 'Server backup completed successfully', time: '3h ago', unread: false },
  { id: 5, type: 'article', msg: 'Article "Budget 2024" reached 10k views', time: '5h ago', unread: false },
];

const MOCK_FC = [
  { id: 1, title: 'Claim: India GDP grows 12% in Q3', rating: 'Misleading', source: 'Social Media', submitted: '2h ago', status: 'pending' },
  { id: 2, title: 'Claim: New vaccine 99.9% effective against all variants', rating: 'False', source: 'WhatsApp Forward', submitted: '4h ago', status: 'pending' },
  { id: 3, title: 'Claim: Sensex to reach 1 lakh by 2025', rating: 'Unverified', source: 'News Portal', submitted: '1d ago', status: 'pending' },
  { id: 4, title: 'Claim: Government to ban social media for under-18', rating: 'True', source: 'Official Statement', submitted: '2d ago', status: 'reviewed' },
];

const CHART_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul'];
const CHART_VIEWS  = [38,52,44,67,58,81,73];
const CHART_ARTS   = [22,30,18,40,35,52,46];

/* ──────────────────────────────────────────
   HELPERS
────────────────────────────────────────── */
const fmtNum  = n => n >= 1000 ? `${(n/1000).toFixed(1)}K` : String(n);
const fmtDate = d => { try { return new Date(d).toLocaleDateString('en-IN',{ day:'numeric', month:'short', year:'numeric' }); } catch { return d; } };
const avatarColor = name => { const colors = ['#c84b2f','#d4a843','#2d9e6b','#2563eb','#7c3aed','#db2777']; return colors[(name||'?').charCodeAt(0) % colors.length]; };
const initials = name => (name||'?').split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
const scoreColor = s => s >= 90 ? 'var(--green)' : s >= 70 ? 'var(--gold)' : 'var(--rust)';

/* ──────────────────────────────────────────
   SUB-COMPONENTS
────────────────────────────────────────── */

/* Stat Card */
const StatCard = ({ label, value, delta, up, icon: Icon, color, spark }) => (
  <div className="ad-stat" style={{ borderTopColor: color }}>
    <div style={{ position:'absolute', right:14, top:10, opacity:0.05 }}><Icon size={50}/></div>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14, position:'relative' }}>
      <div>
        <span className="ad-section-label">{label}</span>
        <div style={{ fontFamily:"'Bebas Neue'", fontSize:'2.2rem', color:'var(--ink)', lineHeight:1 }}>{value}</div>
      </div>
      {delta && (
        <span style={{
          fontSize:'0.68rem', fontWeight:700,
          color: up ? 'var(--green)' : 'var(--red)',
          background: up ? 'var(--green2)' : 'var(--red2)',
          padding:'2px 7px', display:'flex', alignItems:'center', gap:2
        }}>
          {up ? <ArrowUpRight size={11}/> : <ArrowDownRight size={11}/>} {delta}
        </span>
      )}
    </div>
    {spark && (
      <div className="ad-spark">
        {spark.map((h,i) => (
          <span key={i} style={{ height:`${h}%`, background: i===spark.length-1 ? color : `${color}33` }} />
        ))}
      </div>
    )}
  </div>
);

/* Avatar */
const Avatar = ({ name, src, size=32 }) => (
  <div className="ad-avatar" style={{ width:size, height:size, background: src ? 'transparent' : avatarColor(name), color:'#fff', fontSize:size*0.3 }}>
    {src ? <img src={src} alt={name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.target.style.display='none'} /> : initials(name)}
  </div>
);

/* Role Badge */
const RoleBadge = ({ role }) => {
  const RIcon = ROLE_ICONS[role] || User;
  return (
    <span className={`ad-role ${ROLE_COLORS[role] || 'role-user'}`}>
      <RIcon size={10}/> {role}
    </span>
  );
};

/* Section Header */
const SectionHeader = ({ title, subtitle, action }) => (
  <div className="flex items-center justify-between mb-4">
    <div>
      <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.5rem', color:'var(--ink)', letterSpacing:'0.04em', lineHeight:1 }}>{title}</h2>
      {subtitle && <p style={{ fontSize:'0.75rem', color:'var(--muted)', marginTop:2 }}>{subtitle}</p>}
    </div>
    {action}
  </div>
);

/* Spinner */
const Spinner = () => <Loader size={18} className="ad-spinner" color="var(--rust)" />;

/* ──────────────────────────────────────────
   DASHBOARD TAB
────────────────────────────────────────── */
const DashboardTab = ({ stats, articles, users, onNav }) => {
  const topArticles = [...articles].sort((a,b)=>(b.views||0)-(a.views||0)).slice(0,5);
  const recentUsers = [...users].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5);

  return (
    <>
      {/* Stats */}
      <div className="grid-4 mb-6">
        <StatCard label="Total Articles" value={fmtNum(stats.totalArticles)} delta="+12%" up icon={Newspaper} color="var(--rust)" spark={[40,55,35,70,50,80,65]}/>
        <StatCard label="Total Views"    value={fmtNum(stats.totalViews)}    delta="+8.3%" up icon={Eye} color="var(--gold)" spark={[30,45,60,40,75,55,90]}/>
        <StatCard label="Total Users"    value={fmtNum(stats.totalUsers)}    delta="+5%" up icon={Users} color="var(--green)" spark={[50,40,60,55,70,65,80]}/>
        <StatCard label="Pending Review" value={String(stats.pendingReview)} delta="-2" up={false} icon={AlertCircle} color="var(--rust2)" spark={[80,70,60,50,40,30,25]}/>
      </div>

      {/* Charts + Activity */}
      <div className="grid-2-1 mb-6">
        {/* Bar chart */}
        <div className="ad-card">
          <div className="ad-card-header flex items-center justify-between" style={{ padding:'16px 20px' }}>
            <div>
              <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.2rem', letterSpacing:'0.04em' }}>Traffic Overview</h3>
              <p className="text-sm text-muted">Views & articles published per month</p>
            </div>
            <span className="ad-badge ad-badge-gold">2024</span>
          </div>
          <div style={{ padding:'20px 20px 16px' }}>
            {/* Legend */}
            <div className="flex gap-4 mb-4" style={{ fontSize:'0.72rem', fontWeight:600, color:'var(--muted)' }}>
              <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:10, height:10, background:'var(--rust)', display:'inline-block', borderRadius:2 }}/> Views (K)</span>
              <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:10, height:10, background:'var(--gold)', display:'inline-block', borderRadius:2 }}/> Articles</span>
            </div>
            <div style={{ display:'flex', gap:8, height:130, alignItems:'flex-end' }}>
              {CHART_MONTHS.map((m,i) => (
                <div key={m} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
                  <div style={{ width:'100%', display:'flex', gap:3, alignItems:'flex-end', height:110 }}>
                    <div style={{ flex:1, height:`${CHART_VIEWS[i]}%`, background:'var(--rust)', borderRadius:'2px 2px 0 0', opacity:0.85 }}/>
                    <div style={{ flex:1, height:`${CHART_ARTS[i]}%`, background:'var(--gold)', borderRadius:'2px 2px 0 0', opacity:0.85 }}/>
                  </div>
                  <span style={{ fontSize:'0.6rem', color:'var(--muted2)', textTransform:'uppercase', letterSpacing:'0.05em' }}>{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="ad-card">
          <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border2)' }}>
            <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.2rem', letterSpacing:'0.04em' }}>Quick Stats</h3>
          </div>
          <div style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:14 }}>
            {[
              { label:'Active Users', value:stats.activeUsers||3120, total:stats.totalUsers||4820, color:'var(--green)' },
              { label:'Published', value:articles.filter(a=>a.isPublished!==false).length, total:articles.length, color:'var(--rust)' },
              { label:'Featured', value:articles.filter(a=>a.isFeatured).length, total:articles.length, color:'var(--gold)' },
              { label:'Fact Checked', value:stats.factChecks||342, total:stats.totalArticles||1284, color:'var(--blue)' },
            ].map(({ label, value, total, color }) => (
              <div key={label}>
                <div className="flex justify-between mb-4" style={{ fontSize:'0.78rem', fontWeight:600 }}>
                  <span>{label}</span>
                  <span style={{ color:'var(--muted)' }}>{fmtNum(value)} / {fmtNum(total)}</span>
                </div>
                <div className="ad-meter-track">
                  <div className="ad-meter-fill" style={{ width:`${Math.min(100, Math.round(value/total*100))||0}%`, background:color }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top articles + Recent users */}
      <div className="grid-2">
        {/* Top Articles */}
        <div className="ad-card">
          <div className="flex items-center justify-between" style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)' }}>
            <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.1rem', letterSpacing:'0.04em' }}>Top Articles</h3>
            <button className="ad-btn ad-btn-ghost ad-btn-sm" onClick={()=>onNav('articles')}><ChevronRight size={13}/> View All</button>
          </div>
          <div style={{ padding:'8px 0' }}>
            {topArticles.map((a,i) => (
              <div key={a._id} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 20px', borderBottom: i<topArticles.length-1 ? '1px solid var(--border2)' : 'none' }}>
                <span style={{ fontFamily:"'Bebas Neue'", fontSize:'1.3rem', color:'var(--border)', minWidth:24, textAlign:'center' }}>{i+1}</span>
                {a.image && <img src={a.image} alt="" style={{ width:44, height:32, objectFit:'cover', border:'1px solid var(--border)', flexShrink:0 }}/>}
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:'0.82rem', fontWeight:600, lineHeight:1.35, overflow:'hidden', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical' }}>{a.title}</p>
                  <p className="text-sm text-muted" style={{ marginTop:2 }}>{fmtNum(a.views||0)} views · <span className="ad-badge ad-badge-default" style={{ fontSize:'0.55rem' }}>{a.category}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Users */}
        <div className="ad-card">
          <div className="flex items-center justify-between" style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)' }}>
            <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.1rem', letterSpacing:'0.04em' }}>Recent Users</h3>
            <button className="ad-btn ad-btn-ghost ad-btn-sm" onClick={()=>onNav('users')}><ChevronRight size={13}/> View All</button>
          </div>
          <div style={{ padding:'8px 0' }}>
            {recentUsers.map((u,i) => (
              <div key={u._id} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 20px', borderBottom: i<recentUsers.length-1 ? '1px solid var(--border2)' : 'none' }}>
                <Avatar name={u.name} src={u.avatar} />
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:'0.82rem', fontWeight:600 }} className="truncate">{u.name}</p>
                  <p className="text-sm text-muted truncate">{u.email}</p>
                </div>
                <RoleBadge role={u.role}/>
                <div className={`ad-status-dot ${u.isActive ? 'dot-active' : 'dot-inactive'}`}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

/* ──────────────────────────────────────────
   ARTICLES TAB
────────────────────────────────────────── */
const ARTICLE_FORM_INIT = { title:'', category:'Politics', description:'', content:'', image:'', tags:'', isFeatured:false, isLive:false, isPublished:true, credibilityScore:95 };

const ArticlesTab = ({ articles, setArticles, showToast, loading }) => {
  const [search,    setSearch]    = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [filterPub, setFilterPub] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget,setEditTarget]= useState(null);
  const [form,      setForm]      = useState(ARTICLE_FORM_INIT);
  const [saving,    setSaving]    = useState(false);
  const [page,      setPage]      = useState(1);
  const [imageFile, setImageFile] = useState(null);
  const fileRef = useRef();
  const PER_PAGE = 8;

  const filtered = articles.filter(a => {
    const matchCat = filterCat === 'All' || a.category === filterCat;
    const matchPub = filterPub === 'All' || (filterPub === 'Published' ? a.isPublished!==false : a.isPublished===false);
    const matchQ   = !search || (a.title||'').toLowerCase().includes(search.toLowerCase());
    return matchCat && matchPub && matchQ;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated  = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);

  const openAdd  = () => { setForm(ARTICLE_FORM_INIT); setEditTarget(null); setImageFile(null); setModalOpen(true); };
  const openEdit = a => {
    setForm({
      title: a.title||'', category: a.category||'Politics',
      description: a.description||'', content: a.content||'',
      image: a.image||'', tags: (a.tags||[]).join(', '),
      isFeatured: a.isFeatured||false, isLive: a.isLive||false,
      isPublished: a.isPublished!==false, credibilityScore: a.credibilityScore||95
    });
    setEditTarget(a._id||a.id);
    setImageFile(null);
    setModalOpen(true);
  };

  const handleSave = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      let imageUrl = form.image;
      if (imageFile) {
        try {
          const res = await uploadAPI.image(imageFile);
          imageUrl = res.data?.url || imageUrl;
        } catch { /* keep old url */ }
      }
      const payload = {
        ...form, image: imageUrl,
        tags: form.tags.split(',').map(t=>t.trim()).filter(Boolean),
      };
      if (editTarget) {
        try {
          await newsAPI.update(editTarget, payload);
        } catch {}
        setArticles(prev => prev.map(a => (a._id||a.id)===editTarget ? { ...a, ...payload } : a));
        showToast('Article updated', 'success');
      } else {
        try {
          const res = await newsAPI.create(payload);
          const created = res.data?.data || res.data || { ...payload, _id: Date.now().toString(), createdAt: new Date().toISOString(), views:0 };
          setArticles(prev => [created, ...prev]);
        } catch {
          setArticles(prev => [{ ...payload, _id: Date.now().toString(), createdAt: new Date().toISOString(), views:0, author:{name:'Admin'} }, ...prev]);
        }
        showToast('Article published', 'success');
      }
      setModalOpen(false);
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this article?')) return;
    try { await newsAPI.delete(id); } catch {}
    setArticles(prev => prev.filter(a => (a._id||a.id) !== id));
    showToast('Article deleted', 'error');
  };

  const toggleFeatured = async (id) => {
    try { await adminAPI.toggleFeatured(id); } catch {}
    setArticles(prev => prev.map(a => (a._id||a.id)===id ? { ...a, isFeatured:!a.isFeatured } : a));
  };

  const togglePublished = async (id) => {
    const article = articles.find(a=>(a._id||a.id)===id);
    if (!article) return;
    try { await newsAPI.update(id, { isPublished: !article.isPublished }); } catch {}
    setArticles(prev => prev.map(a => (a._id||a.id)===id ? { ...a, isPublished:!a.isPublished } : a));
    showToast(article.isPublished ? 'Article unpublished' : 'Article published', 'info');
  };

  return (
    <>
      <SectionHeader title="Articles" subtitle={`${filtered.length} total articles`}
        action={<button className="ad-btn ad-btn-primary" onClick={openAdd}><Plus size={14}/> New Article</button>}
      />

      {/* Toolbar */}
      <div className="ad-card mb-4">
        <div style={{ padding:'12px 16px', display:'flex', gap:10, flexWrap:'wrap', alignItems:'center' }}>
          <div className="ad-search-wrap" style={{ flex:1, minWidth:200 }}>
            <Search size={14} className="ad-search-icon"/>
            <input className="ad-input" placeholder="Search articles…" value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}/>
          </div>
          <div style={{ position:'relative', minWidth:150 }}>
            <Filter size={13} style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'var(--muted2)', pointerEvents:'none' }}/>
            <select className="ad-select" value={filterCat} onChange={e=>{setFilterCat(e.target.value);setPage(1);}} style={{ paddingLeft:30 }}>
              <option value="All">All Categories</option>
              {CATEGORIES.map(c=><option key={c}>{c}</option>)}
            </select>
            <ChevronDown size={12} style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', color:'var(--muted2)', pointerEvents:'none' }}/>
          </div>
          <div style={{ position:'relative', minWidth:130 }}>
            <select className="ad-select" value={filterPub} onChange={e=>{setFilterPub(e.target.value);setPage(1);}}>
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
            <ChevronDown size={12} style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', color:'var(--muted2)', pointerEvents:'none' }}/>
          </div>
          <button className="ad-btn ad-btn-ghost" onClick={()=>{setFilterCat('All');setFilterPub('All');setSearch('');setPage(1);}}>
            <RefreshCw size={13}/> Reset
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="ad-card">
        <div style={{ overflowX:'auto' }}>
          <table className="ad-table">
            <thead>
              <tr>
                <th style={{ width:360 }}>Article</th>
                <th>Category</th>
                <th>Author</th>
                <th>Date</th>
                <th>Views</th>
                <th>Credibility</th>
                <th>Status</th>
                <th style={{ textAlign:'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={8} style={{ textAlign:'center', padding:'2rem' }}><Spinner/></td></tr>
              ) : paginated.length === 0 ? (
                <tr><td colSpan={8} className="ad-empty"><FileText size={36}/><br/>No articles found.</td></tr>
              ) : paginated.map(a => (
                <tr key={a._id||a.id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      {a.image ? (
                        <img src={a.image} alt="" style={{ width:60, height:42, objectFit:'cover', flexShrink:0, border:'1px solid var(--border)' }}/>
                      ) : (
                        <div style={{ width:60, height:42, background:'var(--cream)', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
                          <Newspaper size={16} color="var(--muted2)"/>
                        </div>
                      )}
                      <div>
                        <div style={{ fontWeight:600, fontSize:'0.82rem', lineHeight:1.4, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden', maxWidth:260 }}>
                          {a.title}
                          {a.isFeatured && <span style={{ marginLeft:5 }}><Star size={11} fill="var(--gold)" color="var(--gold)"/></span>}
                          {a.isLive && <span className="ad-badge ad-badge-red" style={{ marginLeft:6, fontSize:'0.52rem' }}>LIVE</span>}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td><span className="ad-badge ad-badge-default">{a.category}</span></td>
                  <td style={{ color:'var(--muted)', fontSize:'0.78rem' }}>{a.author?.name || a.author || 'Admin'}</td>
                  <td style={{ color:'var(--muted)', fontSize:'0.75rem', whiteSpace:'nowrap' }}>{fmtDate(a.createdAt||a.date)}</td>
                  <td style={{ fontSize:'0.78rem', fontWeight:600 }}>{fmtNum(a.views||0)}</td>
                  <td style={{ minWidth:110 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <div className="ad-meter-track" style={{ flex:1 }}>
                        <div className="ad-meter-fill" style={{ width:`${a.credibilityScore||85}%`, background:scoreColor(a.credibilityScore||85) }}/>
                      </div>
                      <span style={{ fontSize:'0.72rem', fontWeight:700, minWidth:30 }}>{a.credibilityScore||85}%</span>
                    </div>
                  </td>
                  <td>
                    <button className="ad-toggle" onClick={()=>togglePublished(a._id||a.id)}
                      style={{ background: a.isPublished!==false ? 'var(--green)' : 'var(--border)' }}
                      title={a.isPublished!==false ? 'Published' : 'Draft'}
                    >
                      <span style={{ position:'absolute', top:2, left: a.isPublished!==false ? 18 : 2, width:16, height:16, borderRadius:'50%', background:'#fff', boxShadow:'0 1px 3px rgba(0,0,0,0.2)', transition:'left 0.2s' }}/>
                    </button>
                  </td>
                  <td style={{ textAlign:'right' }}>
                    <div style={{ display:'flex', gap:5, justifyContent:'flex-end' }}>
                      <button className="ad-icon-btn warning" onClick={()=>toggleFeatured(a._id||a.id)} title={a.isFeatured?'Unfeature':'Feature'}>
                        <Star size={13} fill={a.isFeatured?'var(--gold)':'none'} color={a.isFeatured?'var(--gold)':'currentColor'}/>
                      </button>
                      <button className="ad-icon-btn" onClick={()=>openEdit(a)} title="Edit"><Edit size={13}/></button>
                      <button className="ad-icon-btn danger" onClick={()=>handleDelete(a._id||a.id)} title="Delete"><Trash2 size={13}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div style={{ padding:'11px 16px', borderTop:'1px solid var(--border2)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:'0.72rem', color:'var(--muted)' }}>
            Showing {Math.min((page-1)*PER_PAGE+1, filtered.length)}–{Math.min(page*PER_PAGE, filtered.length)} of {filtered.length}
          </span>
          <div style={{ display:'flex', gap:3 }}>
            <button className="ad-page-btn" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}><ChevronLeft size={13}/></button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_,i) => i+1).map(p => (
              <button key={p} className={`ad-page-btn${page===p?' active':''}`} onClick={()=>setPage(p)}>{p}</button>
            ))}
            <button className="ad-page-btn" onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages||totalPages===0}><ChevronRight size={13}/></button>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="ad-modal-bg" onClick={()=>!saving&&setModalOpen(false)}>
          <div className="ad-modal" style={{ width:'100%', maxWidth:680, maxHeight:'90vh', display:'flex', flexDirection:'column', borderTop:'4px solid var(--rust)' }} onClick={e=>e.stopPropagation()}>
            {/* Modal header */}
            <div style={{ padding:'16px 24px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
              <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.5rem', letterSpacing:'0.04em' }}>
                {editTarget ? 'Edit Article' : 'New Article'}
              </h2>
              <button onClick={()=>setModalOpen(false)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--muted)' }}><X size={18}/></button>
            </div>

            {/* Modal body */}
            <form onSubmit={handleSave} style={{ flex:1, overflowY:'auto', padding:'20px 24px', display:'flex', flexDirection:'column', gap:15 }}>
              {/* Title */}
              <div>
                <label className="ad-section-label">Title *</label>
                <input className="ad-input" placeholder="Enter article headline…" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required/>
              </div>

              <div className="grid-2">
                <div>
                  <label className="ad-section-label">Category *</label>
                  <div style={{ position:'relative' }}>
                    <select className="ad-select" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
                      {CATEGORIES.map(c=><option key={c}>{c}</option>)}
                    </select>
                    <ChevronDown size={13} style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', color:'var(--muted2)', pointerEvents:'none' }}/>
                  </div>
                </div>
                <div>
                  <label className="ad-section-label">Credibility Score</label>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <input type="range" min={0} max={100} value={form.credibilityScore} onChange={e=>setForm({...form,credibilityScore:+e.target.value})} style={{ flex:1 }}/>
                    <span style={{ fontWeight:700, fontSize:'0.88rem', minWidth:36, color:scoreColor(form.credibilityScore) }}>{form.credibilityScore}%</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="ad-section-label">Description *</label>
                <textarea className="ad-textarea" placeholder="Brief summary of the article…" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} rows={3} required/>
              </div>

              {/* Content */}
              <div>
                <label className="ad-section-label">Full Content *</label>
                <textarea className="ad-textarea" placeholder="Full article content…" value={form.content} onChange={e=>setForm({...form,content:e.target.value})} rows={5} required style={{ minHeight:120 }}/>
              </div>

              {/* Image */}
              <div>
                <label className="ad-section-label">Image</label>
                <div style={{ display:'flex', gap:10 }}>
                  <input className="ad-input" placeholder="https://…or upload below" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} style={{ flex:1 }}/>
                  <button type="button" className="ad-btn ad-btn-ghost" onClick={()=>fileRef.current?.click()} style={{ flexShrink:0 }}>
                    <Upload size={13}/> Upload
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={e=>{const f=e.target.files[0];if(f){setImageFile(f);setForm({...form,image:URL.createObjectURL(f)});}}}/>
                </div>
                {form.image && <div style={{ marginTop:8, height:90, overflow:'hidden', border:'1px solid var(--border)' }}><img src={form.image} alt="preview" style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.target.style.display='none'}/></div>}
              </div>

              {/* Tags */}
              <div>
                <label className="ad-section-label">Tags (comma separated)</label>
                <input className="ad-input" placeholder="Cricket, India, Sports…" value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})}/>
              </div>

              {/* Toggles */}
              <div style={{ display:'flex', gap:20, flexWrap:'wrap' }}>
                {[
                  { key:'isPublished', label:'Published' },
                  { key:'isFeatured', label:'Featured' },
                  { key:'isLive', label:'Live / Breaking' },
                ].map(({ key, label }) => (
                  <label key={key} style={{ display:'flex', alignItems:'center', gap:8, cursor:'pointer', fontSize:'0.82rem', fontWeight:600 }}>
                    <button type="button" className={`ad-toggle ${form[key]?'on':'off'}`} onClick={()=>setForm({...form,[key]:!form[key]})}>
                      <span style={{ position:'absolute', top:2, left:form[key]?18:2, width:16, height:16, borderRadius:'50%', background:'#fff', transition:'left 0.2s' }}/>
                    </button>
                    {label}
                  </label>
                ))}
              </div>

              <div style={{ display:'flex', gap:10, justifyContent:'flex-end', paddingTop:4 }}>
                <button type="button" className="ad-btn ad-btn-ghost" onClick={()=>setModalOpen(false)}>Cancel</button>
                <button type="submit" className="ad-btn ad-btn-primary" disabled={saving}>
                  {saving ? <><Spinner/> Saving…</> : editTarget ? <><Save size={13}/> Update</> : <><Send size={13}/> Publish</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

/* ──────────────────────────────────────────
   ANALYTICS TAB
────────────────────────────────────────── */
const AnalyticsTab = ({ articles }) => {
  const catCount = CATEGORIES.reduce((acc, c) => {
    acc[c] = articles.filter(a=>a.category===c).length;
    return acc;
  }, {});
  const total = articles.length || 1;
  const COLORS = ['var(--rust)','var(--gold)','var(--green)','var(--blue)','#7c3aed','#db2777','#0891b2','#ea580c'];

  return (
    <>
      <SectionHeader title="Analytics" subtitle="Traffic, engagement & content performance"/>

      {/* Row 1 */}
      <div className="grid-4 mb-6">
        <StatCard label="Avg. Views/Article" value={fmtNum(Math.round(articles.reduce((a,n)=>a+(n.views||0),0)/Math.max(1,articles.length)))} up icon={Eye} color="var(--blue)" spark={[40,55,48,62,54,75,68]}/>
        <StatCard label="Fact Checked" value="342" delta="+5%" up icon={ShieldCheck} color="var(--green)" spark={[50,40,60,55,70,65,80]}/>
        <StatCard label="Avg. Credibility" value={`${Math.round(articles.reduce((a,n)=>a+(n.credibilityScore||85),0)/Math.max(1,articles.length))}%`} up icon={CheckCircle} color="var(--gold)" spark={[70,75,72,78,80,82,84]}/>
        <StatCard label="Live Articles" value={String(articles.filter(a=>a.isLive).length)} icon={Zap} color="var(--rust2)" spark={[3,5,2,7,4,6,8]}/>
      </div>

      <div className="grid-2 mb-6">
        {/* Category Breakdown */}
        <div className="ad-card">
          <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)' }}>
            <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.2rem', letterSpacing:'0.04em' }}>Articles by Category</h3>
          </div>
          <div style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
            {CATEGORIES.map((c,i) => {
              const pct = Math.round((catCount[c]||0)/total*100);
              return (
                <div key={c} className="ad-cat-row">
                  <span style={{ fontSize:'0.78rem', fontWeight:600, minWidth:90 }}>{c}</span>
                  <div className="ad-meter-track" style={{ flex:1 }}>
                    <div className="ad-meter-fill" style={{ width:`${pct}%`, background:COLORS[i%COLORS.length] }}/>
                  </div>
                  <span style={{ fontSize:'0.72rem', color:'var(--muted)', minWidth:50, textAlign:'right' }}>{catCount[c]||0} ({pct}%)</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Credibility distribution */}
        <div className="ad-card">
          <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)' }}>
            <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.2rem', letterSpacing:'0.04em' }}>Credibility Distribution</h3>
          </div>
          <div style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:14 }}>
            {[
              { label:'High (90–100%)', min:90, max:100, color:'var(--green)' },
              { label:'Medium (70–89%)', min:70, max:89, color:'var(--gold)' },
              { label:'Low (0–69%)', min:0, max:69, color:'var(--rust)' },
            ].map(({ label, min, max, color }) => {
              const count = articles.filter(a=>(a.credibilityScore||85)>=min&&(a.credibilityScore||85)<=max).length;
              const pct = Math.round(count/total*100);
              return (
                <div key={label}>
                  <div className="flex justify-between mb-4" style={{ fontSize:'0.78rem', fontWeight:600, marginBottom:6 }}>
                    <span style={{ display:'flex', alignItems:'center', gap:6 }}><span style={{ width:10, height:10, background:color, display:'inline-block', borderRadius:50 }}/>{label}</span>
                    <span style={{ color:'var(--muted)' }}>{count} articles · {pct}%</span>
                  </div>
                  <div className="ad-meter-track" style={{ height:8 }}>
                    <div className="ad-meter-fill" style={{ width:`${pct}%`, background:color }}/>
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop:8, padding:'12px', background:'var(--cream)', border:'1px solid var(--border2)', fontSize:'0.78rem', color:'var(--muted)' }}>
              <strong style={{ color:'var(--ink)' }}>Avg. Credibility Score:</strong> {Math.round(articles.reduce((a,n)=>a+(n.credibilityScore||85),0)/Math.max(1,articles.length))}%
            </div>
          </div>
        </div>
      </div>

      {/* Monthly trend */}
      <div className="ad-card">
        <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)' }}>
          <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.2rem', letterSpacing:'0.04em' }}>Monthly Trend — Views (K)</h3>
        </div>
        <div style={{ padding:'20px' }}>
          <div style={{ display:'flex', gap:8, height:160, alignItems:'flex-end' }}>
            {CHART_MONTHS.map((m,i) => (
              <div key={m} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
                <span style={{ fontSize:'0.68rem', color:'var(--muted)', fontWeight:600 }}>{CHART_VIEWS[i]}K</span>
                <div style={{ width:'100%', height:`${CHART_VIEWS[i]}%`, background:`linear-gradient(to top, var(--rust), var(--rust2))`, borderRadius:'3px 3px 0 0', opacity:0.85 }}/>
                <span style={{ fontSize:'0.6rem', color:'var(--muted2)', textTransform:'uppercase', letterSpacing:'0.06em' }}>{m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

/* ──────────────────────────────────────────
   USERS TAB
────────────────────────────────────────── */
const UsersTab = ({ users, setUsers, showToast }) => {
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(false);

  const filtered = users.filter(u => {
    const matchRole = filterRole === 'All' || u.role === filterRole;
    const matchStatus = filterStatus === 'All' || (filterStatus==='Active'?u.isActive:!u.isActive);
    const matchQ = !search || (u.name||'').toLowerCase().includes(search.toLowerCase()) || (u.email||'').toLowerCase().includes(search.toLowerCase());
    return matchRole && matchStatus && matchQ;
  });

  const updateRole = async (id, role) => {
    setLoading(true);
    try { await adminAPI.updateRole(id, role); } catch {}
    setUsers(prev => prev.map(u => u._id===id ? { ...u, role } : u));
    showToast(`Role updated to ${role}`, 'success');
    setLoading(false);
  };

  const toggleBan = async (id) => {
    const user = users.find(u=>u._id===id);
    if (!user) return;
    if (!window.confirm(`${user.isActive?'Ban':'Unban'} this user?`)) return;
    try { await adminAPI.updateRole(id, user.role); } catch {}
    setUsers(prev => prev.map(u => u._id===id ? { ...u, isActive:!u.isActive } : u));
    showToast(user.isActive ? 'User banned' : 'User unbanned', user.isActive?'error':'success');
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Permanently delete this user?')) return;
    try { await adminAPI.deleteUser(id); } catch {}
    setUsers(prev => prev.filter(u => u._id!==id));
    showToast('User deleted', 'error');
  };

  return (
    <>
      <SectionHeader title="Users" subtitle={`${filtered.length} users found`}/>

      {/* Summary cards */}
      <div className="grid-4 mb-4">
        {[
          { label:'Total Users', value:users.length, color:'var(--blue)' },
          { label:'Active', value:users.filter(u=>u.isActive).length, color:'var(--green)' },
          { label:'Banned', value:users.filter(u=>!u.isActive).length, color:'var(--red)' },
          { label:'Admins/Editors', value:users.filter(u=>u.role!=='user').length, color:'var(--rust)' },
        ].map(({ label, value, color }) => (
          <div key={label} className="ad-card" style={{ padding:'16px 20px', borderTop:`3px solid ${color}` }}>
            <span className="ad-section-label">{label}</span>
            <div style={{ fontFamily:"'Bebas Neue'", fontSize:'2rem', color:'var(--ink)', lineHeight:1.1 }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="ad-card mb-4">
        <div style={{ padding:'12px 16px', display:'flex', gap:10, flexWrap:'wrap', alignItems:'center' }}>
          <div className="ad-search-wrap" style={{ flex:1, minWidth:180 }}>
            <Search size={14} className="ad-search-icon"/>
            <input className="ad-input" placeholder="Search by name or email…" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <div style={{ position:'relative', minWidth:130 }}>
            <select className="ad-select" value={filterRole} onChange={e=>setFilterRole(e.target.value)}>
              <option value="All">All Roles</option>
              {ROLES.map(r=><option key={r} value={r}>{r.charAt(0).toUpperCase()+r.slice(1)}</option>)}
            </select>
            <ChevronDown size={12} style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', color:'var(--muted2)', pointerEvents:'none' }}/>
          </div>
          <div style={{ position:'relative', minWidth:130 }}>
            <select className="ad-select" value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Banned">Banned</option>
            </select>
            <ChevronDown size={12} style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', color:'var(--muted2)', pointerEvents:'none' }}/>
          </div>
        </div>
      </div>

      <div className="ad-card">
        <div style={{ overflowX:'auto' }}>
          <table className="ad-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Saved</th>
                <th>Status</th>
                <th style={{ textAlign:'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="ad-empty"><Users size={36}/><br/>No users found.</td></tr>
              ) : filtered.map(u => (
                <tr key={u._id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <Avatar name={u.name} src={u.avatar}/>
                      <div style={{ minWidth:0 }}>
                        <p style={{ fontWeight:600, fontSize:'0.84rem' }} className="truncate">{u.name}</p>
                        <p className="text-sm text-muted truncate">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ position:'relative' }}>
                      <select
                        value={u.role}
                        onChange={e=>updateRole(u._id, e.target.value)}
                        style={{ fontFamily:'DM Sans', fontSize:'0.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em', padding:'3px 22px 3px 8px', border:'1.5px solid var(--border)', background:'transparent', cursor:'pointer', appearance:'none', outline:'none', borderRadius:99 }}
                        className={ROLE_COLORS[u.role]}
                      >
                        {ROLES.map(r=><option key={r}>{r}</option>)}
                      </select>
                      <ChevronDown size={10} style={{ position:'absolute', right:6, top:'50%', transform:'translateY(-50%)', color:'var(--muted2)', pointerEvents:'none' }}/>
                    </div>
                  </td>
                  <td style={{ color:'var(--muted)', fontSize:'0.78rem', whiteSpace:'nowrap' }}>{fmtDate(u.createdAt)}</td>
                  <td style={{ fontSize:'0.78rem', color:'var(--muted)' }}>{u.savedArticles?.length||0}</td>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                      <div className={`ad-status-dot ${u.isActive?'dot-active':'dot-inactive'}`}/>
                      <span style={{ fontSize:'0.75rem', color:u.isActive?'var(--green)':'var(--muted)' }}>{u.isActive?'Active':'Banned'}</span>
                    </div>
                  </td>
                  <td style={{ textAlign:'right' }}>
                    <div style={{ display:'flex', gap:5, justifyContent:'flex-end' }}>
                      <button className={`ad-icon-btn ${u.isActive?'danger':'success'}`} onClick={()=>toggleBan(u._id)} title={u.isActive?'Ban User':'Unban User'}>
                        {u.isActive ? <Ban size={13}/> : <UserCheck size={13}/>}
                      </button>
                      <button className="ad-icon-btn danger" onClick={()=>deleteUser(u._id)} title="Delete User">
                        <Trash2 size={13}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

/* ──────────────────────────────────────────
   ROLES TAB
────────────────────────────────────────── */
const RolesTab = ({ users, setUsers, showToast }) => {
  const roleInfo = [
    { role:'admin', icon:Crown, color:'var(--rust)', description:'Full access: manage all content, users, roles, and system settings.', permissions:['Create/Edit/Delete any article','Manage all users','Assign roles','Access analytics','System settings','Fact-check moderation'] },
    { role:'editor', icon:Shield, color:'var(--gold)', description:'Can create and manage articles, moderate comments, and run fact checks.', permissions:['Create/Edit own articles','Edit others\' articles','Moderate comments','Fact-check submissions','View analytics'] },
    { role:'user', icon:User, color:'var(--muted)', description:'Standard reader account with ability to comment and save articles.', permissions:['Read all articles','Post comments','Save articles','View own history'] },
  ];

  return (
    <>
      <SectionHeader title="Roles & Permissions" subtitle="Manage user roles and what each role can do"/>

      {/* Role cards */}
      <div className="grid-3 mb-6">
        {roleInfo.map(({ role, icon:Icon, color, description, permissions }) => {
          const count = users.filter(u=>u.role===role).length;
          return (
            <div key={role} className="ad-card" style={{ borderTop:`3px solid ${color}` }}>
              <div style={{ padding:'20px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
                  <div style={{ width:40, height:40, borderRadius:'50%', background:`${color}20`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <Icon size={18} color={color}/>
                  </div>
                  <div>
                    <div style={{ fontFamily:"'Bebas Neue'", fontSize:'1.3rem', letterSpacing:'0.04em', textTransform:'uppercase' }}>{role}</div>
                    <div style={{ fontSize:'0.72rem', color:'var(--muted)' }}>{count} user{count!==1?'s':''}</div>
                  </div>
                </div>
                <p style={{ fontSize:'0.78rem', color:'var(--muted)', lineHeight:1.5, marginBottom:14 }}>{description}</p>
                <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                  {permissions.map(p => (
                    <div key={p} style={{ display:'flex', alignItems:'center', gap:7, fontSize:'0.76rem' }}>
                      <CheckCircle size={12} color={color}/> {p}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Users by role */}
      <div className="ad-card">
        <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)' }}>
          <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.2rem', letterSpacing:'0.04em' }}>Users & Assigned Roles</h3>
        </div>
        <div style={{ overflowX:'auto' }}>
          <table className="ad-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Current Role</th>
                <th>Joined</th>
                <th>Status</th>
                <th style={{ textAlign:'right' }}>Change Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                      <Avatar name={u.name} src={u.avatar}/>
                      <div>
                        <p style={{ fontWeight:600, fontSize:'0.82rem' }}>{u.name}</p>
                        <p className="text-sm text-muted">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td><RoleBadge role={u.role}/></td>
                  <td style={{ fontSize:'0.76rem', color:'var(--muted)' }}>{fmtDate(u.createdAt)}</td>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                      <div className={`ad-status-dot ${u.isActive?'dot-active':'dot-inactive'}`}/>
                      <span style={{ fontSize:'0.74rem', color:u.isActive?'var(--green)':'var(--muted)' }}>{u.isActive?'Active':'Banned'}</span>
                    </div>
                  </td>
                  <td style={{ textAlign:'right' }}>
                    <div style={{ display:'flex', gap:5, justifyContent:'flex-end' }}>
                      {ROLES.filter(r=>r!==u.role).map(r => (
                        <button key={r} className="ad-btn ad-btn-ghost ad-btn-sm"
                          onClick={async()=>{ try{await adminAPI.updateRole(u._id,r);}catch{} setUsers(prev=>prev.map(x=>x._id===u._id?{...x,role:r}:x)); showToast(`${u.name} → ${r}`,'success'); }}>
                          <Shield size={11}/> {r}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

/* ──────────────────────────────────────────
   FACT CHECK TAB
────────────────────────────────────────── */
const FactCheckTab = ({ showToast }) => {
  const [items, setItems] = useState(MOCK_FC);
  const [tab, setTab] = useState('pending');

  const filtered = items.filter(f => tab==='all' || f.status===tab);

  const setRating = (id, rating) => {
    setItems(prev => prev.map(f => f.id===id ? { ...f, status:'reviewed', rating } : f));
    showToast(`Marked as ${rating}`, 'success');
  };

  const ratingColor = r => ({ True:'var(--green)', False:'var(--red)', Misleading:'var(--gold)', Unverified:'var(--muted)' }[r] || 'var(--muted)');

  return (
    <>
      <SectionHeader title="Fact Check" subtitle="Review and moderate submitted fact-check claims"/>

      {/* Stats */}
      <div className="grid-4 mb-6">
        {[
          { label:'Pending', value:items.filter(f=>f.status==='pending').length, color:'var(--gold)' },
          { label:'Reviewed', value:items.filter(f=>f.status==='reviewed').length, color:'var(--green)' },
          { label:'Marked True', value:items.filter(f=>f.rating==='True').length, color:'var(--green)' },
          { label:'Marked False', value:items.filter(f=>f.rating==='False').length, color:'var(--red)' },
        ].map(({ label, value, color }) => (
          <div key={label} className="ad-card" style={{ padding:'16px 20px', borderTop:`3px solid ${color}` }}>
            <span className="ad-section-label">{label}</span>
            <div style={{ fontFamily:"'Bebas Neue'", fontSize:'2rem', lineHeight:1.1 }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="ad-card">
        <div className="ad-tabs" style={{ paddingLeft:20, background:'#faf7f2' }}>
          {[['pending','Pending'],['reviewed','Reviewed'],['all','All']].map(([v,l]) => (
            <button key={v} className={`ad-tab${tab===v?' active':''}`} onClick={()=>setTab(v)}>{l}</button>
          ))}
        </div>
        <div style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
          {filtered.length===0 ? (
            <div className="ad-empty"><ShieldCheck size={40}/><br/>No items in this section.</div>
          ) : filtered.map(f => (
            <div key={f.id} className="ad-fc-card">
              <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12, marginBottom:10 }}>
                <div style={{ flex:1 }}>
                  <p style={{ fontWeight:700, fontSize:'0.88rem', lineHeight:1.4, marginBottom:4 }}>{f.title}</p>
                  <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                    <span className="ad-badge ad-badge-default"><Globe size={10}/> {f.source}</span>
                    <span className="ad-badge ad-badge-default"><Clock size={10}/> {f.submitted}</span>
                    {f.status==='reviewed' && (
                      <span className="ad-badge" style={{ color:ratingColor(f.rating), borderColor:`${ratingColor(f.rating)}50`, background:`${ratingColor(f.rating)}15` }}>
                        {f.rating==='True'?<Check size={9}/>:f.rating==='False'?<X size={9}/>:<AlertTriangle size={9}/>} {f.rating}
                      </span>
                    )}
                  </div>
                </div>
                {f.status === 'pending' && (
                  <div style={{ display:'flex', gap:6, flexShrink:0 }}>
                    <button className="ad-btn ad-btn-success ad-btn-sm" onClick={()=>setRating(f.id,'True')}><Check size={12}/> True</button>
                    <button className="ad-btn ad-btn-danger ad-btn-sm" onClick={()=>setRating(f.id,'False')}><X size={12}/> False</button>
                    <button className="ad-btn ad-btn-ghost ad-btn-sm" onClick={()=>setRating(f.id,'Misleading')}><AlertTriangle size={12}/> Misleading</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

/* ──────────────────────────────────────────
   COMMENTS TAB
────────────────────────────────────────── */
const MOCK_COMMENTS = [
  { id:1, text:'Great article! Very informative and well-researched.', user:'Arjun M.', article:'India T20 World Cup', date:'2h ago', status:'approved' },
  { id:2, text:'This is completely false. Where are your sources?', user:'Anonymous', article:'Budget 2024', date:'3h ago', status:'pending' },
  { id:3, text:'ISRO has done it again! Proud of our scientists!', user:'Priya S.', article:'Chandrayaan-4', date:'5h ago', status:'approved' },
  { id:4, text:'Spam spam spam buy followers now!!!', user:'SpamBot', article:'Sensex Surge', date:'6h ago', status:'pending' },
  { id:5, text:'The data presented seems outdated. Please update.', user:'Vikram N.', article:'Budget 2024', date:'1d ago', status:'pending' },
];

const CommentsTab = ({ showToast }) => {
  const [comments, setComments] = useState(MOCK_COMMENTS);
  const [tab, setTab] = useState('pending');

  const filtered = comments.filter(c => tab==='all' || c.status===tab);

  const approve = id => { setComments(prev=>prev.map(c=>c.id===id?{...c,status:'approved'}:c)); showToast('Comment approved','success'); };
  const remove  = id => { setComments(prev=>prev.filter(c=>c.id!==id)); showToast('Comment deleted','error'); };

  return (
    <>
      <SectionHeader title="Comments" subtitle="Moderate user comments across all articles"/>

      <div className="grid-3 mb-6">
        {[
          { label:'Total', value:comments.length, color:'var(--blue)' },
          { label:'Pending', value:comments.filter(c=>c.status==='pending').length, color:'var(--gold)' },
          { label:'Approved', value:comments.filter(c=>c.status==='approved').length, color:'var(--green)' },
        ].map(({label,value,color}) => (
          <div key={label} className="ad-card" style={{ padding:'16px 20px', borderTop:`3px solid ${color}` }}>
            <span className="ad-section-label">{label}</span>
            <div style={{ fontFamily:"'Bebas Neue'", fontSize:'2rem', lineHeight:1.1 }}>{value}</div>
          </div>
        ))}
      </div>

      <div className="ad-card">
        <div className="ad-tabs" style={{ paddingLeft:20, background:'#faf7f2' }}>
          {[['pending','Pending'],['approved','Approved'],['all','All']].map(([v,l]) => (
            <button key={v} className={`ad-tab${tab===v?' active':''}`} onClick={()=>setTab(v)}>{l}</button>
          ))}
        </div>
        <div>
          {filtered.length===0 ? (
            <div className="ad-empty"><MessageSquare size={40}/><br/>No comments here.</div>
          ) : filtered.map(c => (
            <div key={c.id} style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)', display:'flex', alignItems:'flex-start', gap:12 }}>
              <Avatar name={c.user} size={34}/>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                  <span style={{ fontWeight:700, fontSize:'0.82rem' }}>{c.user}</span>
                  <span className="ad-badge ad-badge-default">{c.article}</span>
                  <span style={{ fontSize:'0.72rem', color:'var(--muted)', marginLeft:'auto' }}>{c.date}</span>
                </div>
                <p style={{ fontSize:'0.84rem', color:'var(--ink)', lineHeight:1.5 }}>{c.text}</p>
              </div>
              <div style={{ display:'flex', gap:5, flexShrink:0 }}>
                {c.status==='pending' && (
                  <button className="ad-icon-btn success" onClick={()=>approve(c.id)} title="Approve"><Check size={13}/></button>
                )}
                <button className="ad-icon-btn danger" onClick={()=>remove(c.id)} title="Delete"><Trash2 size={13}/></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

/* ──────────────────────────────────────────
   NOTIFICATIONS TAB
────────────────────────────────────────── */
const NotificationsTab = ({ showToast }) => {
  const [notifs, setNotifs] = useState(MOCK_NOTIFS);

  const markAllRead = () => setNotifs(prev=>prev.map(n=>({...n,unread:false})));
  const dismiss = id => setNotifs(prev=>prev.filter(n=>n.id!==id));

  const iconFor = type => ({ fact:<ShieldCheck size={15} color="var(--gold)"/>, user:<Users size={15} color="var(--blue)"/>, comment:<MessageSquare size={15} color="var(--rust)"/>, system:<Settings size={15} color="var(--muted)"/>, article:<Newspaper size={15} color="var(--green)"/> }[type] || <Bell size={15}/>);

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <SectionHeader title="Notifications" subtitle={`${notifs.filter(n=>n.unread).length} unread`}/>
        <button className="ad-btn ad-btn-ghost" onClick={markAllRead}><CheckCircle size={13}/> Mark all read</button>
      </div>

      <div className="ad-card">
        {notifs.length===0 ? (
          <div className="ad-empty"><Bell size={40}/><br/>No notifications.</div>
        ) : notifs.map(n => (
          <div key={n.id} className={`ad-notif-item${n.unread?' unread':''}`}>
            <div style={{ width:34, height:34, borderRadius:'50%', background: n.unread?'var(--rust3)':'var(--cream)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              {iconFor(n.type)}
            </div>
            <div style={{ flex:1 }}>
              <p style={{ fontSize:'0.84rem', fontWeight: n.unread?600:400, color:'var(--ink)', lineHeight:1.4 }}>{n.msg}</p>
              <p style={{ fontSize:'0.72rem', color:'var(--muted)', marginTop:2 }}>{n.time}</p>
            </div>
            {n.unread && <div style={{ width:7, height:7, borderRadius:'50%', background:'var(--rust)', flexShrink:0, marginTop:4 }}/>}
            <button style={{ background:'none', border:'none', cursor:'pointer', color:'var(--muted)', padding:4, flexShrink:0 }} onClick={()=>dismiss(n.id)}><X size={14}/></button>
          </div>
        ))}
      </div>
    </>
  );
};

/* ──────────────────────────────────────────
   SETTINGS TAB
────────────────────────────────────────── */
const SettingsTab = ({ showToast }) => {
  const [settings, setSettings] = useState({
    siteName: 'FactPulse', tagline: 'India\'s Most Trusted News Platform',
    allowRegistration: true, requireEmailVerification: true,
    autoPublish: false, moderateComments: true,
    emailNotifications: true, pushNotifications: false,
    maintenanceMode: false, analyticsEnabled: true,
  });

  const save = () => showToast('Settings saved', 'success');

  const Toggle = ({ k, label, desc }) => (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 0', borderBottom:'1px solid var(--border2)' }}>
      <div>
        <p style={{ fontSize:'0.84rem', fontWeight:600 }}>{label}</p>
        {desc && <p style={{ fontSize:'0.74rem', color:'var(--muted)', marginTop:2 }}>{desc}</p>}
      </div>
      <button className={`ad-toggle ${settings[k]?'on':'off'}`} onClick={()=>setSettings(p=>({...p,[k]:!p[k]}))}>
        <span style={{ position:'absolute', top:2, left:settings[k]?18:2, width:16, height:16, borderRadius:'50%', background:'#fff', transition:'left 0.2s' }}/>
      </button>
    </div>
  );

  return (
    <>
      <SectionHeader title="Settings" subtitle="Configure your FactPulse admin settings"/>

      <div className="grid-2">
        {/* General */}
        <div className="ad-card">
          <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)' }}>
            <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.1rem', letterSpacing:'0.04em' }}>General</h3>
          </div>
          <div style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
            <div>
              <label className="ad-section-label">Site Name</label>
              <input className="ad-input" value={settings.siteName} onChange={e=>setSettings(p=>({...p,siteName:e.target.value}))}/>
            </div>
            <div>
              <label className="ad-section-label">Tagline</label>
              <input className="ad-input" value={settings.tagline} onChange={e=>setSettings(p=>({...p,tagline:e.target.value}))}/>
            </div>
            <button className="ad-btn ad-btn-primary" onClick={save} style={{ marginTop:4 }}><Save size={13}/> Save Changes</button>
          </div>
        </div>

        {/* Toggles */}
        <div className="ad-card">
          <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)' }}>
            <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.1rem', letterSpacing:'0.04em' }}>Features</h3>
          </div>
          <div style={{ padding:'4px 20px 8px' }}>
            <Toggle k="allowRegistration"       label="Allow Registration"      desc="Let new users sign up"/>
            <Toggle k="requireEmailVerification" label="Email Verification"     desc="Require verified email before login"/>
            <Toggle k="autoPublish"             label="Auto-Publish Articles"  desc="Skip draft review step"/>
            <Toggle k="moderateComments"        label="Moderate Comments"       desc="Approve comments before showing"/>
            <Toggle k="emailNotifications"      label="Email Notifications"     desc="Send admin email alerts"/>
            <Toggle k="analyticsEnabled"        label="Analytics Tracking"     desc="Collect usage statistics"/>
            <Toggle k="maintenanceMode"         label="Maintenance Mode"        desc="Show site-down message to visitors"/>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="ad-card mt-4" style={{ borderTop:'3px solid var(--red)' }}>
        <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--border2)' }}>
          <h3 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.1rem', letterSpacing:'0.04em', color:'var(--red)' }}>Danger Zone</h3>
        </div>
        <div style={{ padding:'16px 20px', display:'flex', gap:10, flexWrap:'wrap' }}>
          <button className="ad-btn ad-btn-danger" onClick={()=>showToast('Cache cleared','success')}><RefreshCw size={13}/> Clear Cache</button>
          <button className="ad-btn ad-btn-ghost" onClick={()=>showToast('Export started','info')}><Download size={13}/> Export Data</button>
          <button className="ad-btn ad-btn-danger" onClick={()=>window.confirm('Reset all settings?')&&showToast('Settings reset','error')}><AlertTriangle size={13}/> Reset Settings</button>
        </div>
      </div>
    </>
  );
};

/* ══════════════════════════════════════════
   MAIN ADMIN DASHBOARD
══════════════════════════════════════════ */
const AdminDashboard = () => {
  const [collapsed,  setCollapsed]  = useState(false);
  const [activeNav,  setActiveNav]  = useState('dashboard');
  const [articles,   setArticles]   = useState(FALLBACK_ARTICLES);
  const [users,      setUsers]      = useState(FALLBACK_USERS);
  const [stats,      setStats]      = useState(FALLBACK_STATS);
  const [toast,      setToast]      = useState(null);
  const [loading,    setLoading]    = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Load real data */
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [statsRes, articlesRes, usersRes] = await Promise.allSettled([
          adminAPI.getStats(),
          newsAPI.getAll({ limit:50 }),
          adminAPI.getUsers(),
        ]);
        if (statsRes.status==='fulfilled') setStats(statsRes.value.data?.data || statsRes.value.data || FALLBACK_STATS);
        if (articlesRes.status==='fulfilled') {
          const data = articlesRes.value.data?.data || articlesRes.value.data || [];
          if (Array.isArray(data) && data.length>0) setArticles(data);
        }
        if (usersRes.status==='fulfilled') {
          const data = usersRes.value.data?.data || usersRes.value.data || [];
          if (Array.isArray(data) && data.length>0) setUsers(data);
        }
      } catch {}
      setLoading(false);
    };
    loadData();
  }, []);

  const showToast = useCallback((msg, type='success') => {
    const icons = { success:<CheckCircle size={15} color="#4ade80"/>, error:<AlertCircle size={15} color="#f87171"/>, info:<Info size={15} color="#60a5fa"/> };
    setToast({ msg, icon: icons[type] || icons.success });
    setTimeout(()=>setToast(null), 3200);
  }, []);

  const totalUnread = NAV.reduce((a,n)=>a+(n.badge||0),0);

  const renderContent = () => {
    switch(activeNav) {
      case 'dashboard': return <DashboardTab stats={stats} articles={articles} users={users} onNav={setActiveNav}/>;
      case 'articles':  return <ArticlesTab articles={articles} setArticles={setArticles} showToast={showToast} loading={loading}/>;
      case 'analytics': return <AnalyticsTab articles={articles}/>;
      case 'users':     return <UsersTab users={users} setUsers={setUsers} showToast={showToast}/>;
      case 'roles':     return <RolesTab users={users} setUsers={setUsers} showToast={showToast}/>;
      case 'factcheck': return <FactCheckTab showToast={showToast}/>;
      case 'comments':  return <CommentsTab showToast={showToast}/>;
      case 'notifs':    return <NotificationsTab showToast={showToast}/>;
      case 'settings':  return <SettingsTab showToast={showToast}/>;
      default:          return <DashboardTab stats={stats} articles={articles} users={users} onNav={setActiveNav}/>;
    }
  };

  const navLabel = NAV.find(n=>n.id===activeNav)?.label||'Dashboard';

  return (
    <>
      <style>{css}</style>
      <div className="ad-layout">

        {/* ── SIDEBAR ── */}
        <aside className={`ad-sidebar${collapsed?' collapsed':''}`}>

          {/* Logo */}
          <div className="ad-sidebar-logo">
            {!collapsed && (
              <div style={{ display:'flex', alignItems:'center', gap:2 }}>
                <span style={{ fontFamily:"'Bebas Neue'", fontSize:'1.5rem', color:'var(--rust)', letterSpacing:'0.06em' }}>Fact</span>
                <span style={{ fontFamily:"'Bebas Neue'", fontSize:'1.5rem', color:'#fff', letterSpacing:'0.06em' }}>Pulse</span>
                <span style={{ marginLeft:6, background:'var(--rust)', color:'#fff', fontFamily:'DM Sans', fontSize:'0.46rem', fontWeight:700, letterSpacing:'0.1em', padding:'2px 5px', alignSelf:'flex-start', marginTop:6 }}>ADMIN</span>
              </div>
            )}
            <button onClick={()=>setCollapsed(p=>!p)} style={{ background:'none', border:'none', color:'rgba(255,255,255,0.35)', cursor:'pointer', padding:4, display:'flex', flexShrink:0 }}>
              {collapsed ? <Menu size={17}/> : <X size={17}/>}
            </button>
          </div>

          {/* Nav */}
          <nav className="ad-nav">
            {NAV.map((item, idx) => {
              if (item.section) {
                return collapsed ? null : (
                  <div key={idx} className="ad-nav-section">{item.section}</div>
                );
              }
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={()=>setActiveNav(item.id)}
                  className={`ad-nav-item${activeNav===item.id?' active':''}`}
                  title={collapsed ? item.label : ''}
                >
                  <span className="nav-icon"><Icon size={17}/></span>
                  {!collapsed && <span style={{ flex:1, textAlign:'left' }}>{item.label}</span>}
                  {!collapsed && item.badge ? <span className="ad-nav-badge">{item.badge}</span> : null}
                  {collapsed && item.badge ? (
                    <span style={{ position:'absolute', top:6, right:6, width:12, height:12, borderRadius:'50%', background:'var(--rust)', fontSize:'0.45rem', fontWeight:700, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>{item.badge}</span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* User strip */}
          {!collapsed && (
            <div style={{ padding:'14px 16px', borderTop:'1px solid rgba(255,255,255,0.06)', flexShrink:0 }}>
              <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                <div style={{ width:32, height:32, background:'var(--rust)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'0.85rem', borderRadius:'50%', flexShrink:0 }}>A</div>
                <div style={{ minWidth:0 }}>
                  <p style={{ fontSize:'0.78rem', fontWeight:700, color:'#fff', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>Admin User</p>
                  <p style={{ fontSize:'0.64rem', color:'rgba(255,255,255,0.3)' }}>admin@factpulse.in</p>
                </div>
                <Link to="/" style={{ marginLeft:'auto', color:'rgba(255,255,255,0.25)', flexShrink:0 }} title="Back to site"><LogOut size={14}/></Link>
              </div>
            </div>
          )}
        </aside>

        {/* ── MAIN ── */}
        <main className="ad-main">

          {/* Topbar */}
          <header className="ad-topbar">
            <div style={{ flex:1 }}>
              <h1 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.5rem', color:'var(--ink)', letterSpacing:'0.04em', lineHeight:1 }}>{navLabel}</h1>
              <p style={{ fontSize:'0.7rem', color:'var(--muted)', marginTop:1 }}>
                {new Date().toLocaleDateString('en-IN',{ weekday:'long', year:'numeric', month:'long', day:'numeric' })}
              </p>
            </div>

            {/* Global search */}
            <div className="ad-search-wrap" style={{ width:240 }}>
              <Search size={14} className="ad-search-icon"/>
              <input className="ad-input" placeholder="Quick search…" style={{ fontSize:'0.8rem' }}/>
            </div>

            {/* Refresh */}
            <button className="ad-icon-btn" title="Refresh" onClick={()=>window.location.reload()}>
              <RefreshCw size={15}/>
            </button>

            {/* Notif bell */}
            <button className="ad-icon-btn" style={{ position:'relative' }} onClick={()=>setActiveNav('notifs')} title="Notifications">
              <Bell size={16}/>
              {totalUnread>0 && (
                <span style={{ position:'absolute', top:3, right:3, width:8, height:8, borderRadius:'50%', background:'var(--rust)', border:'1.5px solid #fff' }}/>
              )}
            </button>

            {/* New article shortcut */}
            <button className="ad-btn ad-btn-primary" onClick={()=>setActiveNav('articles')}>
              <Plus size={14}/> New Article
            </button>
          </header>

          {/* Content */}
          <div className="ad-content">
            {loading && activeNav==='dashboard' && (
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16, fontSize:'0.8rem', color:'var(--muted)' }}>
                <Spinner/> Loading live data…
              </div>
            )}
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div className="ad-toast">
          {toast.icon} {toast.msg}
        </div>
      )}
    </>
  );
};

export default AdminDashboard;