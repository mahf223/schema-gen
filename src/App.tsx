import { useState, useEffect } from "react";
import {
  Sparkles,
  Search,
  Copy,
  Check,
  Download,
  Terminal,
  FileCode,
  Chrome,
  ArrowRight,
  RefreshCw,
  Gauge,
  HelpCircle,
  Eye,
  Settings,
  Shield,
  FileJson,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  Lightbulb,
  Building2,
  FolderTree,
  User,
  GraduationCap,
  Briefcase,
  Layers,
  FileSpreadsheet,
  Trash2,
  Award,
  Sun,
  Moon,
  Info
} from "lucide-react";
import { SavedSchema, UserRole } from "./types";
import WizardGenerator from "./components/WizardGenerator";
import TemplateLibrary from "./components/TemplateLibrary";
import SeoTools from "./components/SeoTools";
import BulkGenerator from "./components/BulkGenerator";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  const [activeTab, setActiveTab] = useState<"workspace" | "templates" | "bulk" | "seo" | "admin">("workspace");
  const [role, setRole] = useState<UserRole>("Pro");
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const [stats, setStats] = useState({
    schemasGenerated: 14,
    creditsUsed: 38,
    creditsMax: 100
  });

  const [savedSchemas, setSavedSchemas] = useState<SavedSchema[]>([
    {
      id: "org-ref",
      name: "Znitho Worldwide Corp - Organization Schema",
      type: "Organization",
      schemaJson: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Znitho Worldwide Corp",
        "url": "https://znitho.com",
        "logo": "https://znitho.com/logo.png"
      }, null, 2),
      updatedAt: "2026-05-30T04:10:00Z",
      score: 95
    },
    {
      id: "faq-ref",
      name: "SEO Best Practices FAQ - WP Header",
      type: "FAQPage",
      schemaJson: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": []
      }, null, 2),
      updatedAt: "2026-05-30T03:52:00Z",
      score: 82
    }
  ]);

  const [validationInput, setValidationInput] = useState<string>("");
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [validationResult, setValidationResult] = useState<any>(null);
  const [copiedSavedId, setCopiedSavedId] = useState<string | null>(null);

  // Apply template directly to workspace
  const handleApplyTemplate = (type: string, json: any) => {
    // When a template is clicked, we automatically switch tabs back to the generator
    // but the system allows the user to see the populated value
    setActiveTab("workspace");
    // Show a minor notice banner
    alert(`Successfully loaded ${type} template parameters matching the Znitho SEO standard! Navigate custom fields on high priority.`);
  };

  const handleSaveSchema = (newSchema: SavedSchema) => {
    setSavedSchemas([newSchema, ...savedSchemas]);
    setStats(prev => ({
      ...prev,
      schemasGenerated: prev.schemasGenerated + 1
    }));
  };

  const handleRemoveSaved = (id: string) => {
    setSavedSchemas(savedSchemas.filter(s => s.id !== id));
  };

  const incrementGeneratedCount = () => {
    setStats(prev => ({
      ...prev,
      schemasGenerated: prev.schemasGenerated + 1,
      creditsUsed: Math.min(prev.creditsUsed + 1, prev.creditsMax)
    }));
  };

  // Run JSON live validator logic
  const handleValidateSchemaText = async () => {
    if (!validationInput) return;
    setIsValidating(true);
    try {
      const res = await fetch("/api/validate-schema", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ schemaText: validationInput })
      });
      const data = await res.json();
      setValidationResult(data);
    } catch (e: any) {
      setValidationResult({
        isValid: false,
        score: 10,
        errors: [{ message: `System error checking schema. Error: ${e.message}` }],
        warnings: [],
        advice: "Ensure custom tokens inside JSON parameters strictly contain valid double quotes."
      });
    } finally {
      setIsValidating(false);
    }
  };

  const handleCopySaved = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSavedId(id);
    setTimeout(() => setCopiedSavedId(null), 2000);
  };

  // Sync global HTML class
  useEffect(() => {
    const root = window.document.documentElement;
    if (themeMode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [themeMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      themeMode === "dark" ? "bg-slate-950 text-slate-100" : "bg-[#f8fafc] text-slate-900"
    }`}>
      
      {/* SaaS Announcement / Info Header */}
      <div className="bg-[#1DBCE6] text-slate-950 px-4 py-2 text-center text-xs font-bold font-mono tracking-wider flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-bounce shrink-0" />
        <span>PRO AGENCY FEATURES NOW SHIPPED: AUTOMATED GOOGLE FAQ DROP-DOWNS AUDITOR ENGAGED.</span>
        <a href="#projects-list" className="underline hover:opacity-80 transition-opacity flex items-center gap-1">
          View Saved Projects <ArrowRight className="w-3 h-3" />
        </a>
      </div>

      {/* Main Premium Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-900 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Identity / Logo */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-[#1DBCE6] to-[#00a6cc] text-white shadow-md shadow-[#1DBCE6]/20">
            <Layers className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight bg-gradient-to-r from-[#1DBCE6] to-[#00d0ff] bg-clip-text text-transparent">
                Schema Generator
              </h1>
              <span className="text-[10px] font-mono font-bold bg-[#1DBCE6]/15 text-[#1DBCE6] px-2 py-0.5 rounded">
                by Znitho
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Advanced JSON-LD Structured Data V3</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
          <button
            onClick={() => setActiveTab("workspace")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "workspace"
                ? "bg-[#1DBCE6] text-white shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            AI Workspace
          </button>
          
          <button
            onClick={() => setActiveTab("templates")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "templates"
                ? "bg-[#1DBCE6] text-white shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            Template Library
          </button>

          <button
            onClick={() => setActiveTab("bulk")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "bulk"
                ? "bg-[#1DBCE6] text-white shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            Bulk URLs & CSV
          </button>

          <button
            onClick={() => setActiveTab("seo")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "seo"
                ? "bg-[#1DBCE6] text-white shadow-sm"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            SEO Tags Booster
          </button>

          <button
            onClick={() => setActiveTab("admin")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "admin"
                ? "bg-[#1DBCE6] text-white shadow-sm"
                : "text-slate-700 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            Operations Admin
          </button>
        </nav>

        {/* Controllers: Theme, Roles simulation, and Credit gauge */}
        <div className="flex items-center flex-wrap justify-center gap-4">
          
          {/* User Credits Widget */}
          <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-xl text-center">
            <span className="text-[10px] text-slate-500 dark:text-slate-450 uppercase font-bold block">AI API Queries</span>
            <span className="text-xs font-black text-slate-805 dark:text-white block">
              {stats.creditsUsed} / {stats.creditsMax} Limit
            </span>
          </div>

          {/* User Role selector emulation */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
            <span className="text-[9px] font-bold text-slate-400 uppercase px-2">Account:</span>
            {(["Free", "Pro", "Agency"] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-2.5 py-1 text-[10px] font-extrabold rounded transition-all ${
                  role === r
                    ? "bg-[#1DBCE6] text-white"
                    : "text-slate-550 hover:bg-slate-150 dark:hover:bg-slate-800"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Theme Toggler */}
          <button
            onClick={() => setThemeMode(themeMode === "dark" ? "light" : "dark")}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
          >
            {themeMode === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

        </div>
      </header>

      {/* Hero Header block context */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-10">
        
        {/* Intro */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden border border-slate-850 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-[450px] h-[300px] bg-gradient-to-tr from-[#1DBCE6]/25 to-purple-600/5 blur-[120px] pointer-events-none" />
          
          <div className="space-y-3 max-w-2xl relative z-10">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-wide uppercase px-3 py-1 rounded-full bg-[#1DBCE6]/15 text-[#1DBCE6] border border-[#1DBCE6]/20">
              <Award className="w-3.5 h-3.5" /> High-Performance AI Schema Analyzer
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold leading-tight">
              SaaS Structured Metadata <span className="bg-gradient-to-r from-[#1DBCE6] to-[#40e0ff] bg-clip-text text-transparent">Optimization Engine</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              Achieve rich search snippet coverage instantly. Znitho crawls your target store parameters, translates HTML parameters into immaculate JSON-LD schemas, and boosts click-through ratios (CTR) by up to 34%.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 relative z-10">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 text-center min-w-[110px]">
              <span className="text-2xl font-black text-[#1DBCE6] block">21+</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Schema models</span>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 text-center min-w-[110px]">
              <span className="text-2xl font-black text-emerald-400 block">100%</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Google Safe</span>
            </div>
          </div>
        </div>

        {/* Dynamic Workspace Container */}
        <div id="workspace-container">
          {activeTab === "workspace" && (
            <WizardGenerator
              onSaveSchema={handleSaveSchema}
              selectedRole={role}
              incrementGeneratedCount={incrementGeneratedCount}
            />
          )}

          {activeTab === "templates" && (
            <TemplateLibrary onApplyTemplate={handleApplyTemplate} />
          )}

          {activeTab === "bulk" && (
            <BulkGenerator incrementGeneratedCount={incrementGeneratedCount} />
          )}

          {activeTab === "seo" && (
            <SeoTools />
          )}

          {activeTab === "admin" && (
            <AdminPanel />
          )}
        </div>

        {/* Custom Schema validator live diagnostics playground */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-[#1DBCE6]" />
              <h3 className="text-md font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                Immersive Schema.org JSON-LD Validator
              </h3>
            </div>
            <p className="text-xs text-slate-450 mt-1">
              Paste or type your JSON-LD code into the analyzer block below. Our AI-backed validator scans for schema compatibility limits and missing Google required fields.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Input sandbox area */}
            <div className="md:col-span-7 space-y-4">
              <textarea
                id="validation-code-textarea"
                rows={10}
                value={validationInput}
                onChange={(e) => setValidationInput(e.target.value)}
                placeholder={`{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "Znitho Laser Cutter",\n  "description": "Premium cutting machine with safety glass."\n}`}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-805 text-xs font-mono rounded-xl p-4 focus:outline-none focus:ring-1 focus:ring-[#1DBCE6] text-slate-705 dark:text-slate-200"
              />

              <div className="flex justify-between items-center">
                <button
                  onClick={() => {
                    setValidationInput(JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "LocalBusiness",
                      "name": "Znitho Pizza Parlour",
                      "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "12 Pizza Way"
                      }
                    }, null, 2));
                  }}
                  className="text-xs text-[#1DBCE6] hover:underline"
                >
                  Load sample for Local Business validation
                </button>

                <button
                  id="btn-validate-schema-node"
                  onClick={handleValidateSchemaText}
                  disabled={isValidating || !validationInput}
                  className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-650 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition-colors disabled:opacity-50"
                >
                  {isValidating ? "Scrutinizing tags structure..." : "Audit compliance score"}
                </button>
              </div>
            </div>

            {/* Diagnostics checklist */}
            <div className="md:col-span-5 bg-slate-50 dark:bg-slate-955 rounded-xl p-5 border border-slate-150 dark:border-slate-850 flex flex-col justify-between min-h-[250px]">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-3">
                  Google Rich Results Analysis Report
                </span>
                
                {validationResult ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-350">Validity Score:</span>
                      <span className={`text-sm font-black ${validationResult.isValid ? "text-emerald-500" : "text-amber-500"}`}>
                        {validationResult.score}/100
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold uppercase text-red-500 block">Critical Errors:</span>
                      {validationResult.errors?.length === 0 ? (
                        <p className="text-xs text-emerald-500 font-medium">✓ 0 Errors. Sitelink Schema syntactically correct.</p>
                      ) : (
                        <ul className="list-disc pl-4 space-y-1">
                          {validationResult.errors?.map((err: any, idx: number) => (
                            <li key={idx} className="text-xs text-red-500 font-mono italic">{err.message}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold uppercase text-slate-400 block">Optional Warnings:</span>
                      {validationResult.warnings?.map((warn: string, idx: number) => (
                        <p key={idx} className="text-xs text-slate-500 dark:text-slate-400 font-mono">• {warn}</p>
                      ))}
                    </div>

                    <p className="text-xs text-slate-605 italic leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
                      <strong>Advisor:</strong> {validationResult.advice}
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-8 text-xs text-slate-400 space-y-2">
                    <Info className="w-8 h-8 text-[#1DBCE6] mx-auto opacity-60" />
                    <p>Paste your JSON-LD code block on the left and run diagnostics to fetch real-time compliance results.</p>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-850 mt-4 text-[11px] text-slate-400">
                * The audit algorithms follow official guidelines provided by the schema.org structure foundation.
              </div>
            </div>

          </div>
        </div>

        {/* Saved Projects Dashboard */}
        <div id="projects-list" className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <FileCode className="text-[#1DBCE6] w-5 h-5 flex-shrink-0" />
                Your Saved Schema Projects
              </h3>
              <p className="text-xs text-slate-450 mt-1">
                Access your locally synchronized structured data instances at any time. Customize or load them instantly.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <span>Sync Status:</span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 font-black">
                ● Live Cache Active
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {savedSchemas.length === 0 ? (
              <div className="col-span-2 text-center p-8 text-xs text-slate-400">No projects saved yet. Create a schema in the AI Workspace and click "Save Project".</div>
            ) : (
              savedSchemas.map((schema) => (
                <div
                  key={schema.id}
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl p-5 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">{schema.type} Schema</span>
                      <span className={`text-xs font-bold ${schema.score && schema.score >= 90 ? "text-emerald-500" : "text-amber-500"}`}>
                        ★ Core Score: {schema.score || 85}%
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-750 dark:text-slate-205">{schema.name}</h4>
                    <pre className="text-[9px] font-mono text-slate-500 h-[100px] overflow-auto bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-2 rounded-lg">
                      {schema.schemaJson}
                    </pre>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-850 pt-3">
                    <span className="text-[10px] text-slate-400">Modified: {new Date(schema.updatedAt).toLocaleTimeString()}</span>
                    
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleCopySaved(schema.id, schema.schemaJson)}
                        className="p-1 px-2 text-[10px] rounded bg-white dark:bg-slate-850 hover:bg-slate-100 border border-slate-200 dark:border-slate-800 text-slate-655 font-bold flex items-center gap-1 text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        {copiedSavedId === schema.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-555" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => {
                          setValidationInput(schema.schemaJson);
                          alert("Schema transferred to compliance validator tool sandbox!");
                        }}
                        className="p-1 px-2 text-[10px] rounded bg-[#1DBCE6]/10 text-[#1DBCE6] hover:bg-[#1DBCE6]/20 font-bold transition-colors"
                      >
                        Load Auditor
                      </button>

                      <button
                        onClick={() => handleRemoveSaved(schema.id)}
                        className="p-1.5 text-red-500 hover:bg-red-500/10 rounded transition-colors"
                        title="Delete project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 dark:border-slate-900 mt-16 px-6 py-8 bg-slate-50 dark:bg-slate-950 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          <div className="space-y-1">
            <p className="font-bold text-slate-855 dark:text-slate-150">Schema Generator by Znitho © 2026</p>
            <p className="text-[11px] text-slate-400">Premium AI-powered structured data schemas validation and optimization panel.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 font-medium">
            <a href="https://schema.org" target="_blank" rel="noreferrer" className="hover:text-[#1DBCE6] transition-colors flex items-center gap-1">
              schema.org <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <a href="https://search.google.com/test/rich-results" target="_blank" rel="noreferrer" className="hover:text-[#1DBCE6] transition-colors flex items-center gap-1">
              Google Rich Results test <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <a href="#projects-list" className="hover:text-[#1DBCE6] transition-colors">
              Synchronization Cache
            </a>
          </div>

        </div>
      </footer>

    </div>
  );
}
