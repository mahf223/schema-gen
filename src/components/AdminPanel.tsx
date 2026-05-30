import { useState } from "react";
import { Users, CreditCard, BarChart3, Database, Key, Check, Plus, Settings, ShieldAlert, Award } from "lucide-react";

interface AdminUser {
  id: string;
  email: string;
  role: "Free" | "Pro" | "Agency";
  queriesCount: number;
  joined: string;
}

export default function AdminPanel() {
  const [panelTab, setPanelTab] = useState<"users" | "subscriptions" | "analytics" | "api">("users");
  
  const [usersList, setUsersList] = useState<AdminUser[]>([
    { id: "u-1", email: "seo.expert@ahrefs-agency.com", role: "Agency", queriesCount: 1420, joined: "2025-11-12" },
    { id: "u-2", email: "blogger.jessie@wordpress.org", role: "Pro", queriesCount: 310, joined: "2026-02-28" },
    { id: "u-3", email: "shopify.shop@znithostores.com", role: "Pro", queriesCount: 890, joined: "2026-04-15" },
    { id: "u-4", email: "student.dev@university.edu", role: "Free", queriesCount: 12, joined: "2026-05-20" }
  ]);

  const [apiKeys, setApiKeys] = useState([
    { name: "Production Web Scraping Hook", key: "zn_live_928...39fs", queriesSum: 8902 },
    { name: "Dev/HMR Sandbox Hook", key: "zn_test_230...f721", queriesSum: 201 }
  ]);

  const [activePromo, setActivePromo] = useState<string>("SUMMER25SEC");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Upgrade Role handler
  const toggleUserRole = (id: string) => {
    setUsersList(prev => prev.map(user => {
      if (user.id === id) {
        const nextRoleMap: Record<string, "Free" | "Pro" | "Agency"> = {
          "Free": "Pro",
          "Pro": "Agency",
          "Agency": "Free"
        };
        return { ...user, role: nextRoleMap[user.role] };
      }
      return user;
    }));
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-6">
      
      {/* Admin Title Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <ShieldAlert className="text-[#1DBCE6] w-5 h-5 shrink-0" />
            Znitho SEO Operations Control Panel
          </h2>
          <p className="text-xs text-slate-450 mt-1">
            System administration console: user limits tracking, credit updates, usage metrics, and subscription plans settings.
          </p>
        </div>

        {/* Panel Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-100 dark:border-slate-850">
          <button
            onClick={() => setPanelTab("users")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              panelTab === "users" ? "bg-[#1DBCE6] text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Users
          </button>

          <button
            onClick={() => setPanelTab("subscriptions")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              panelTab === "subscriptions" ? "bg-[#1DBCE6] text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            Subscriptions
          </button>

          <button
            onClick={() => setPanelTab("analytics")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              panelTab === "analytics" ? "bg-[#1DBCE6] text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Usage Tracking
          </button>

          <button
            onClick={() => setPanelTab("api")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              panelTab === "api" ? "bg-[#1DBCE6] text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            Schema API Keys
          </button>
        </div>
      </div>

      {/* METRIC ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-100 dark:border-slate-850">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Users</span>
          <p className="text-xl font-black text-slate-800 dark:text-white mt-1">42,904</p>
          <span className="text-[10px] text-emerald-500 font-bold">+18% MoM</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-100 dark:border-slate-850">
          <span className="text-[10px] uppercase font-bold text-slate-400">Monthly Subscriptions</span>
          <p className="text-xl font-black text-[#1DBCE6] mt-1">$14,500</p>
          <span className="text-[10px] text-slate-500 font-bold">Stripe Managed</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-100 dark:border-slate-850">
          <span className="text-[10px] uppercase font-bold text-slate-400">AI Schema API Queries</span>
          <p className="text-xl font-black text-slate-800 dark:text-white mt-1">112,892</p>
          <span className="text-[10px] text-emerald-500 font-bold">99.8% Response Speed</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-100 dark:border-slate-850">
          <span className="text-[10px] uppercase font-bold text-slate-400">Index Coverage</span>
          <p className="text-xl font-black text-emerald-500 mt-1">94.5%</p>
          <span className="text-[10px] text-slate-450">Google Rich Snips</span>
        </div>
      </div>

      {/* TAB SUB-PAGES */}
      {panelTab === "users" && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white">Active Operational Customers</h3>
          <div className="border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
            {usersList.map((user) => (
              <div key={user.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs bg-slate-50/20 dark:bg-slate-950/10">
                <div className="space-y-1">
                  <p className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    {user.email}
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      user.role === "Agency" ? "bg-purple-100 dark:bg-purple-950 text-purple-600" :
                      user.role === "Pro" ? "bg-cyan-100 dark:bg-cyan-950 text-[#1DBCE6]" :
                      "bg-slate-100 dark:bg-slate-800 text-slate-500"
                    }`}>
                      {user.role} Acc
                    </span>
                  </p>
                  <p className="text-[11px] text-slate-400">Created: {user.joined} • Total AI crawlers run: {user.queriesCount}</p>
                </div>

                <button
                  onClick={() => toggleUserRole(user.id)}
                  className="px-4 py-2 font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-[#1DBCE6] text-slate-700 dark:text-slate-200 text-xs transition-colors self-start md:self-auto"
                >
                  Adjust SubscriptionTier
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {panelTab === "subscriptions" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-slate-150 dark:border-slate-800 rounded-2xl p-5 space-y-4 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
            <span className="text-[10px] font-bold text-slate-400 uppercase">TIER 1</span>
            <h4 className="text-md font-bold text-slate-800 dark:text-white">Starter Free Tier</h4>
            <p className="text-xl font-bold text-slate-900 dark:text-white">$0.00 / mo</p>
            <p className="text-[11px] text-slate-450">Perfect for WP bloggers starting to implement schema.org data guidelines.</p>
            <div className="text-[10px] text-slate-500 font-semibold space-y-1">
              <p>• limit: 10 queries/day</p>
              <p>• standard templates library</p>
              <p>• metadata manual compilation</p>
            </div>
          </div>

          <div className="border-2 border-[#1DBCE6] rounded-2xl p-5 space-y-4 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
            <span className="absolute top-2 right-2 text-[9px] font-bold bg-[#1DBCE6] text-white px-2 py-0.5 rounded-full">POPULAR</span>
            <span className="text-[10px] font-bold text-[#1DBCE6] uppercase">TIER 2</span>
            <h4 className="text-md font-bold text-slate-800 dark:text-white">SEO Professional</h4>
            <p className="text-xl font-bold text-slate-900 dark:text-white">$29.00 / mo</p>
            <p className="text-[11px] text-slate-450">Designed for Shopify dropshippers and independent SEO developers.</p>
            <div className="text-[10px] text-[#1DBCE6] font-semibold space-y-1">
              <p>• limit: 500 queries/day</p>
              <p>• fully custom Google Rich Results analyzer</p>
              <p>• CSV file bulk importer tool</p>
            </div>
          </div>

          <div className="border border-slate-150 dark:border-slate-800 rounded-2xl p-5 space-y-4 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
            <span className="text-[10px] font-bold text-purple-500 uppercase font-mono">TIER 3</span>
            <h4 className="text-md font-bold text-slate-800 dark:text-white">SEO Agency Pack</h4>
            <p className="text-xl font-bold text-slate-900 dark:text-white">$89.00 / mo</p>
            <p className="text-[11px] text-slate-450">Uncapped API thresholds for fast integration into enterprise search solutions.</p>
            <div className="text-[10px] text-slate-500 font-semibold space-y-1">
              <p>• limit: Uncapped usage</p>
              <p>• Dedicated account specialists</p>
              <p>• Advanced multi-user tracking features</p>
            </div>
          </div>
        </div>
      )}

      {panelTab === "analytics" && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white">Operations Crawling & AI Hits (Past 24 Hours)</h3>
          
          <div className="space-y-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl">
            {/* Visual HTML graph represents traffic peaks */}
            <div className="grid grid-cols-7 gap-2 h-40 pt-4 items-end border-b border-slate-200 dark:border-slate-850">
              <div className="bg-[#1DBCE6] text-center rounded-t text-[9px] text-white font-extrabold flex justify-center items-end" style={{ height: "45%" }}>
                <span className="pb-1">12K</span>
              </div>
              <div className="bg-[#1DBCE6] text-center rounded-t text-[9px] text-white font-extrabold flex justify-center items-end" style={{ height: "65%" }}>
                <span className="pb-1">18K</span>
              </div>
              <div className="bg-slate-300 dark:bg-slate-800 text-center rounded-t text-[9px] text-slate-600 flex justify-center items-end" style={{ height: "35%" }}>
                <span className="pb-1">8K</span>
              </div>
              <div className="bg-[#1DBCE6] text-center rounded-t text-[9px] text-white font-extrabold flex justify-center items-end" style={{ height: "85%" }}>
                <span className="pb-1">29K</span>
              </div>
              <div className="bg-gradient-to-t from-[#1DBCE6] to-slate-800 text-center rounded-t text-[9px] text-white font-extrabold flex justify-center items-end" style={{ height: "100%" }}>
                <span className="pb-1">36K</span>
              </div>
              <div className="bg-[#1DBCE6] text-center rounded-t text-[9px] text-white font-extrabold flex justify-center items-end" style={{ height: "55%" }}>
                <span className="pb-1">14K</span>
              </div>
              <div className="bg-[#1DBCE6] text-center rounded-t text-[9px] text-white font-extrabold flex justify-center items-end" style={{ height: "70%" }}>
                <span className="pb-1">21K</span>
              </div>
            </div>

            <div className="grid grid-cols-7 text-center text-[10px] text-slate-400 font-bold">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri (Peak)</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>
      )}

      {panelTab === "api" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Operational App Keys</h3>
            <button
              onClick={() => {
                setApiKeys([...apiKeys, {
                  name: "New Application Hooks Client",
                  key: "zn_live_382...98de",
                  queriesSum: 0
                }]);
              }}
              className="px-3 py-1.5 rounded-lg bg-[#1DBCE6] hover:bg-[#15a2c9] text-white text-xs font-bold transition-all flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Create Key
            </button>
          </div>

          <div className="border border-slate-100 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            {apiKeys.map((item, index) => (
              <div key={index} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs bg-slate-50/20 dark:bg-slate-950/10">
                <div>
                  <h4 className="font-bold text-slate-850 dark:text-slate-150">{item.name}</h4>
                  <code className="text-slate-450 dark:text-slate-500 font-mono text-[10px] bg-slate-100 dark:bg-slate-950 px-2 py-0.5 rounded mt-1 inline-block">
                    {item.key}
                  </code>
                </div>

                <div className="text-right text-xs">
                  <span className="text-slate-400 block">Total hits:</span>
                  <span className="font-bold text-slate-800 dark:text-white">{item.queriesSum} operations</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
