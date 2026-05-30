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
  Lightbulb
} from "lucide-react";
import { SUPPORTED_SCHEMAS, SchemaTypeDefinition, SavedSchema } from "../types";

interface WizardGeneratorProps {
  onSaveSchema: (newSchema: SavedSchema) => void;
  selectedRole: string;
  incrementGeneratedCount: () => void;
}

export default function WizardGenerator({ onSaveSchema, selectedRole, incrementGeneratedCount }: WizardGeneratorProps) {
  const [activeTab, setActiveTab] = useState<"ai" | "manual">("ai");
  const [selectedSchema, setSelectedSchema] = useState<string>("Product");
  const [urlInput, setUrlInput] = useState<string>("");
  const [isScanningUrl, setIsScanningUrl] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  
  // Final state for generated schema
  const [generatedSchema, setGeneratedSchema] = useState<any>({
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Znitho Alpha Pro",
    "image": "https://example.com/photos/pro.jpg",
    "description": "Enterprise-grade smart device with cutting edge features, manufactured by Znitho.",
    "brand": {
      "@type": "Brand",
      "name": "Znitho"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://example.com/pro",
      "priceCurrency": "USD",
      "price": "599.00",
      "priceValidUntil": "2027-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "127",
      "bestRating": "5",
      "worstRating": "1"
    }
  });

  const [schemaScore, setSchemaScore] = useState<number>(92);
  const [missingFields, setMissingFields] = useState<string[]>(["sku", "gtin13"]);
  const [aiAdvice, setAiAdvice] = useState<string>(
    "Excellent e-commerce metadata setup! Validating positive price currency formats. To rank even higher in Google Shopping carousels, combine this with Merchant Center feeds."
  );

  const [copiedState, setCopiedState] = useState<boolean>(false);
  const [customFields, setCustomFields] = useState<Record<string, string>>({
    name: "Enterprise Solutions Pack",
    url: "https://mysite.com",
    logo: "https://mysite.com/logo.png",
    contactPhone: "+1-800-555-0199",
    sameAs: "https://twitter.com/znithoseo"
  });

  // Handle URL scanning
  const handleScanUrl = async () => {
    if (!urlInput) return;
    setIsScanningUrl(true);
    try {
      const response = await fetch("/api/analyze-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlInput }),
      });
      const data = await response.json();
      setScanResult(data);
      if (data.aiRecommendation?.suggestedType) {
        setSelectedSchema(data.aiRecommendation.suggestedType);
      }
    } catch (error) {
      console.error("Url Scan Error:", error);
    } finally {
      setIsScanningUrl(false);
    }
  };

  // Generate Schema with AI
  const handleAIGenerate = async () => {
    setIsGenerating(true);
    try {
      const payload = {
        schemaType: selectedSchema,
        customPrompt: customPrompt,
        webContext: scanResult ? {
          title: scanResult.metadata?.title,
          description: scanResult.metadata?.description,
          url: scanResult.metadata?.url,
          snippet: scanResult.metadata?.snippet
        } : {
          url: urlInput || "https://example.com",
          title: "Premium Home Page"
        }
      };

      const res = await fetch("/api/generate-schema", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success && data.schema) {
        setGeneratedSchema(data.schema);
        if (data.analysis) {
          setSchemaScore(data.analysis.schemaScore || 85);
          setMissingFields(data.analysis.missingFields || []);
          setAiAdvice(data.analysis.advice || "Generated successfully.");
        }
        incrementGeneratedCount();
      }
    } catch (e) {
      console.error("AI Generation issue:", e);
    } finally {
      setIsGenerating(false);
    }
  };

  // Generate manual schema based on custom fields
  const handleManualCompile = () => {
    const freshSchema: Record<string, any> = {
      "@context": "https://schema.org",
      "@type": selectedSchema,
      ...customFields
    };
    setGeneratedSchema(freshSchema);
    setSchemaScore(78);
    setMissingFields(["image", "priceCurrency"]);
    setAiAdvice("Manual schemas compiled. Use AI Recommendations to auto-inject compliant Google structure nodes.");
  };

  // Save current schema to projects
  const handleSaveToProjects = () => {
    const saved: SavedSchema = {
      id: Math.random().toString(36).substring(4),
      name: `${selectedSchema} - ${generatedSchema.name || "Enterprise Schema"}`,
      type: selectedSchema,
      schemaJson: JSON.stringify(generatedSchema, null, 2),
      updatedAt: new Date().toISOString(),
      urlContext: urlInput || undefined,
      score: schemaScore
    };
    onSaveSchema(saved);
  };

  // Safe string formatting
  const schemaString = JSON.stringify(generatedSchema, null, 2);

  const handleCopyClipboard = () => {
    navigator.clipboard.writeText(schemaString);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  const handleDownloadFile = () => {
    const blob = new Blob([schemaString], { type: "application/ld+json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedSchema.toLowerCase()}-schema.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Mocking WordPress Plugin Output
  const handleWordPressExport = () => {
    const trackingCode = `<!-- Znitho WordPress Header Schema Node -->\n<script type="application/ld+json">\n${schemaString}\n</script>\n<!-- /Znitho Schema Node -->`;
    navigator.clipboard.writeText(trackingCode);
    alert("WordPress compatible JSON-LD code block successfully copied to clipboard! Paste directly into your theme header or Rank Math header injection page.");
  };

  return (
    <div id="wizard-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* LEFT COLUMN: Input Configuration & Controllers */}
      <div id="wizard-config" className="lg:col-span-6 space-y-6">
        
        {/* Step-by-Step Header & Tab Selector */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs">
          <div className="flex justify-between items-center mb-6">
            <div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#1DBCE6]/10 text-[#1DBCE6]">
                Znitho Engine V3
              </span>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white mt-2">Configure Schema Data</h2>
            </div>
            
            {/* View Toggle */}
            <div className="flex bg-slate-50 dark:bg-slate-950 p-1 rounded-lg border border-slate-100 dark:border-slate-800">
              <button
                id="tab-ai-generator"
                onClick={() => setActiveTab("ai")}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  activeTab === "ai"
                    ? "bg-[#1DBCE6] text-white shadow-xs"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                AI Assistant
              </button>
              <button
                id="tab-manual-generator"
                onClick={() => setActiveTab("manual")}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  activeTab === "manual"
                    ? "bg-[#1DBCE6] text-white shadow-xs"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                Manual Wizard
              </button>
            </div>
          </div>

          {/* Core Select Schema Selector */}
          <div className="mb-4">
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              Select Schema Type *
            </label>
            <select
              id="select-schema-type"
              value={selectedSchema}
              onChange={(e) => setSelectedSchema(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1DBCE6]"
            >
              {SUPPORTED_SCHEMAS.map((def) => (
                <option key={def.id} value={def.id}>
                  {def.name} ({def.id})
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
              {SUPPORTED_SCHEMAS.find((s) => s.id === selectedSchema)?.description || "Provides micro-formatting representation."}
            </p>
          </div>
        </div>

        {/* Tab Content A: AI URL Scanner */}
        {activeTab === "ai" && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Search className="w-4 h-4 text-[#1DBCE6]" />
                Option A: Fast-Scan URL Metadata
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Excellent for Bloggers & WooCommerce/Shopify stores. Our crawler extracts meta titles, schemas, and recommends the best fit.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Target Website URL
                </label>
                <div className="relative">
                  <input
                    id="input-url-crawler"
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="e.g. herosport.com/products/active-shoes"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl pl-4 pr-24 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1DBCE6]"
                  />
                  <button
                    id="btn-url-scanner"
                    onClick={handleScanUrl}
                    disabled={isScanningUrl || !urlInput}
                    className="absolute right-1.5 top-1.5 px-4 py-1.5 rounded-lg bg-[#1DBCE6] hover:bg-[#15a2c9] text-white text-xs font-semibold flex items-center gap-1.5 transition-all disabled:opacity-50"
                  >
                    {isScanningUrl ? (
                      <RefreshCw className="w-3 h-3 animate-spin" />
                    ) : (
                      <Sparkles className="w-3 h-3" />
                    )}
                    Scan
                  </button>
                </div>
              </div>

              {/* Crawler Display Response Details */}
              {scanResult && (
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-[#1DBCE6] tracking-wider">
                      Crawl Extraction Success
                    </span>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-500 font-bold px-2 py-0.5 rounded-full">
                      Confidence: {scanResult.aiRecommendation?.confidence || "80"}%
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-350 truncate">
                      {scanResult.metadata?.title || "Page Title Omitted"}
                    </h4>
                    <p className="text-[11px] text-slate-450 truncate mt-1">
                      {scanResult.metadata?.description || "No metadata headers found."}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-150 dark:border-slate-850 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      <strong>AI Suggestion Reason:</strong> {scanResult.aiRecommendation?.reason || "Constructing matching tags details."}
                    </p>
                  </div>
                </div>
              )}

              <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                <label className="block text-xs font-bold text-[#1DBCE6] uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5" />
                  Option B: Custom AI Guidance Prompt
                </label>
                <textarea
                  id="textarea-ai-prompt"
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  rows={3}
                  placeholder="Ask Znitho AI to build custom sections, e.g. 'Add a Shopify discount offer matching $45, custom author bio, and 5-star customer review'"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl p-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#1DBCE6]"
                />
              </div>

              {/* Generate Trigger */}
              <button
                id="btn-ai-generate"
                onClick={handleAIGenerate}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-[#1DBCE6] to-[#009fb8] hover:shadow-lg text-white font-bold py-3.5 px-6 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    AI Sparking Perfect JSON-LD Nodes...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Compliant Schema with AI
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Tab Content B: Manual Wizard fields */}
        {activeTab === "manual" && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Settings className="w-4 h-4 text-slate-500" />
                Required & Recommended Fields Wizard
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Construct structural values securely using direct schema recommendations.
              </p>
            </div>

            <div className="space-y-3">
              {Object.keys(customFields).map((field) => (
                <div key={field} className="grid grid-cols-3 items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500 capitalize">{field}:</span>
                  <input
                    type="text"
                    value={customFields[field]}
                    onChange={(e) => {
                      setCustomFields({ ...customFields, [field]: e.target.value });
                    }}
                    className="col-span-2 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 text-slate-700 dark:text-slate-150 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#1DBCE6]"
                  />
                </div>
              ))}
            </div>

            <button
              id="btn-manual-compile"
              onClick={handleManualCompile}
              className="w-full bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-650 text-white font-bold py-3 px-6 rounded-xl text-xs transition-all mt-4"
            >
              Compile Custom Fields
            </button>
          </div>
        )}

        {/* Checklist of recommendations and advice */}
        <div className="bg-[#1DBCE6]/5 dark:bg-[#1DBCE6]/10 rounded-2xl border border-[#1DBCE6]/20 p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#1DBCE6]/20 text-[#1DBCE6]">
              <Gauge className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-white">SEO Compliance Tracker</h4>
              <p className="text-[11px] text-slate-550">Powered by schema.org search engine standards</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-350">
              <span>Google Rich Results Score:</span>
              <span className={`px-2 py-0.5 rounded ${schemaScore >= 90 ? "text-emerald-500" : "text-amber-500"}`}>
                {schemaScore}/100
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${schemaScore >= 90 ? "bg-emerald-500" : "bg-amber-500"}`}
                style={{ width: `${schemaScore}%` }}
              />
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider"> Omitted Recommended Nodes:</div>
            {missingFields.length === 0 ? (
              <span className="text-xs text-emerald-500 font-bold block">✓ No omission. Fully compliant for Google Shopping & FAQ boxes!</span>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {missingFields.map((field) => (
                  <span key={field} className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-650 font-bold">
                    ⚠️ {field}
                  </span>
                ))}
              </div>
            )}
          </div>

          <p className="text-xs text-slate-550 leading-relaxed border-t border-[#1DBCE6]/10 pt-3">
            <strong>Optimizer Coach:</strong> {aiAdvice}
          </p>
        </div>
      </div>

      {/* RIGHT COLUMN: Output Preview & Interactive JSON Editor */}
      <div id="wizard-output" className="lg:col-span-6 space-y-6">
        
        {/* Output Panel Header & Code block */}
        <div className="bg-slate-950 text-white rounded-2xl border border-slate-850 shadow-xl overflow-hidden flex flex-col h-[520px]">
          <div className="bg-slate-900 px-5 py-3.5 border-b border-slate-850 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#1DBCE6]" />
              <span className="text-xs font-bold font-mono tracking-wider uppercase text-slate-300">
                JSON-LD Linked Data Output
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-wider text-slate-500 uppercase">
                {selectedSchema} / {selectedRole} User
              </span>
            </div>
          </div>

          {/* Interactive Code Viewer/Editor */}
          <div className="flex-1 p-5 overflow-auto font-mono text-xs text-slate-300 leading-normal bg-slate-950 focus:outline-none">
            <pre className="whitespace-pre-wrap select-all">{schemaString}</pre>
          </div>

          {/* Integration Copy / Save Controllers */}
          <div className="bg-slate-900/80 p-4 border-t border-slate-850 grid grid-cols-2 md:grid-cols-4 gap-2">
            <button
              id="btn-copy-schema"
              onClick={handleCopyClipboard}
              className="flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold tracking-wide transition-all"
            >
              {copiedState ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  Copy
                </>
              )}
            </button>

            <button
              id="btn-download-schema"
              onClick={handleDownloadFile}
              className="flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold tracking-wide transition-all"
            >
              <Download className="w-3.5 h-3.5 text-slate-400" />
              Download
            </button>

            <button
              id="btn-wordpress-export"
              onClick={handleWordPressExport}
              className="flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[#1DBCE6] text-xs font-semibold tracking-wide transition-all"
            >
              WordPress block
            </button>

            <button
              id="btn-save-project"
              onClick={handleSaveToProjects}
              className="flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg bg-[#1DBCE6] hover:bg-[#15a2c9] text-white text-xs font-bold tracking-wide transition-all"
            >
              Save Project
            </button>
          </div>
        </div>

        {/* Real-time Google SERP Snippet Preview */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#1DBCE6]" />
              Google SERP Rich Results Preview
            </h3>
            <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center gap-1">
              • Snippet Eligible
            </span>
          </div>

          {/* Realistic SERP display */}
          <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-850 font-sans space-y-2 max-w-xl">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 truncate">
              <span>{urlInput || "https://example.com"}</span>
              <span>›</span>
              <span className="lowercase">{selectedSchema}</span>
            </div>
            
            <h4 className="text-[#1a0dab] dark:text-[#8ab4f8] hover:underline cursor-pointer text-lg md:text-xl font-medium leading-tight">
              {generatedSchema.name || generatedSchema.headline || "Znitho Digital Excellence - Industry Solutions"}
            </h4>

            <p className="text-xs text-slate-650 dark:text-slate-350 leading-relaxed">
              {generatedSchema.description || "Learn how structured schema data optimization triggers organic traffic gains, advanced Google Search snippets formatting, and local SEO dominance."}
            </p>

            {/* Simulated Star Ratings snippet */}
            {selectedSchema.toLowerCase().includes("product") && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-850 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-550">
                <div className="flex items-center gap-1">
                  <span className="text-amber-500 font-semibold">★★★★★</span>
                  <span className="font-bold">4.9</span>
                  <span>(127 reviews)</span>
                </div>
                <span>•</span>
                <span>Price: <strong className="font-semibold text-slate-800 dark:text-slate-100">$599.00</strong></span>
                <span>•</span>
                <span className="text-emerald-600 font-semibold">In stock</span>
              </div>
            )}

            {/* Simulated FAQ snippets */}
            {selectedSchema.toLowerCase().includes("faq") && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-850 space-y-2">
                <div className="text-xs font-semibold text-[#1a0dab] dark:text-[#8ab4f8] cursor-pointer flex items-center gap-1">
                  <span>How long does it take for Google to parse schema?</span>
                  <span className="text-[10px] text-slate-400">▼</span>
                </div>
                <div className="text-xs text-slate-550 pl-2 border-l border-slate-200">
                  Google usually detects and registers valid JSON-LD structured schema codes within 2-4 days of re-indexing.
                </div>
              </div>
            )}

            {/* Simulated Article metadata snippet */}
            {selectedSchema.toLowerCase().includes("article") && (
              <div className="pt-2 border-t border-slate-250 dark:border-slate-850 flex items-center gap-3 text-xs text-slate-500">
                <span className="bg-slate-200 dark:bg-slate-805 px-2 py-0.5 rounded text-[10px]">Author Snippet</span>
                <span>By Znitho Team</span>
                <span>•</span>
                <span>May 30, 2026</span>
              </div>
            )}
          </div>
          
          <div className="text-[11px] text-slate-450 flex items-center gap-1.5 italic">
            <InfoIcon className="w-3.5 h-3.5 text-[#1DBCE6]" />
            Google displays snippets based on user relevance scores. Structured JSON-LD guarantees maximum indexing opportunity.
          </div>
        </div>

      </div>
    </div>
  );
}

function InfoIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 111.083.985l-.53.6a1.5 1.5 0 000 2.22l.53.6a.75.75 0 11-1.083.985l-.041-.02c-.994-.497-2.25.29-2.25 1.4V19.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9h.008v.008H12V9z" />
    </svg>
  );
}
