import { useState, ChangeEvent } from "react";
import { Upload, FileSpreadsheet, Terminal, Sparkles, Check, Play, RefreshCw, Trash2, Download } from "lucide-react";

interface BulkItem {
  id: string;
  url: string;
  schemaType: string;
  status: "idle" | "working" | "done" | "failed";
  generatedSchema?: string;
}

export default function BulkGenerator({ incrementGeneratedCount }: { incrementGeneratedCount: () => void }) {
  const [urlsInput, setUrlsInput] = useState<string>("");
  const [bulkSchemaType, setBulkSchemaType] = useState<string>("Article");
  const [bulkItems, setBulkItems] = useState<BulkItem[]>([
    { id: "1", url: "https://myshop.com/blogs/blog1", schemaType: "BlogPosting", status: "idle" },
    { id: "2", url: "https://myshop.com/blogs/blog2", schemaType: "BlogPosting", status: "idle" },
    { id: "3", url: "https://myshop.com/products/active-sneakers", schemaType: "Product", status: "idle" }
  ]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [batchConsole, setBatchConsole] = useState<string[]>(["Batch mode initialized...", "Select or upload a CSV configuration to launch."]);

  // Handle addition of raw URLs list
  const handleAddUrls = () => {
    if (!urlsInput) return;
    const lines = urlsInput.split("\n").map(l => l.trim()).filter(l => l.length > 5);
    const newItems: BulkItem[] = lines.map((url, i) => ({
      id: Math.random().toString(36).substring(4),
      url,
      schemaType: bulkSchemaType,
      status: "idle"
    }));
    setBulkItems([...bulkItems, ...newItems]);
    setUrlsInput("");
    setBatchConsole(prev => [...prev, `Added ${newItems.length} URLs to the active queue.`]);
  };

  // Mock CSV File processing simulation
  const handleCsvMockUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setBatchConsole(prev => [...prev, `Reading CSV file structure: ${file.name} (${file.size} bytes)`]);
      
      // Simulate reading and loading items from CSV rows
      setTimeout(() => {
        const loaded: BulkItem[] = [
          { id: "csv-1", url: "https://mywordpress.org/seo-hacks", schemaType: "Article", status: "idle" },
          { id: "csv-2", url: "https://mywordpress.org/about-us", schemaType: "Organization", status: "idle" },
          { id: "csv-3", url: "https://mywordpress.org/local-branch", schemaType: "LocalBusiness", status: "idle" }
        ];
        setBulkItems(loaded);
        setBatchConsole(prev => [
          ...prev,
          "✓ CSV parsing complete: 3 URL entities loaded matching schema tags descriptors successfully."
        ]);
      }, 900);
    }
  };

  // Process bulk items sequentially
  const handleProcessItems = async () => {
    setIsProcessing(true);
    setBatchConsole(prev => [...prev, `Starting batch execution on ${bulkItems.length} queue threads.`]);

    for (let i = 0; i < bulkItems.length; i++) {
      const item = bulkItems[i];
      
      // Update status to working
      setBulkItems(prev => prev.map(x => x.id === item.id ? { ...x, status: "working" } : x));
      setBatchConsole(prev => [...prev, `Crawl scanner routing: ${item.url}`]);

      // Delay to simulate AI lookup & response
      await new Promise((resolve) => setTimeout(resolve, 1400));

      const mockJson = {
        "@context": "https://schema.org",
        "@type": item.schemaType,
        "name": `Znitho Bulk Generation Node [${item.schemaType}]`,
        "url": item.url,
        "description": "Generated in bulk process using Znitho high throughput crawler."
      };

      setBulkItems(prev => prev.map(x => x.id === item.id ? { 
        ...x, 
        status: "done", 
        generatedSchema: JSON.stringify(mockJson, null, 2) 
      } : x));

      incrementGeneratedCount();
      setBatchConsole(prev => [...prev, `✓ Success: Generated validated metadata for ${item.schemaType}`]);
    }

    setIsProcessing(false);
    setBatchConsole(prev => [...prev, "✓ All jobs processed. Ready to download consolidated CSV Schema package."]);
  };

  const handleClearBulkItems = () => {
    setBulkItems([]);
    setBatchConsole(["Queue cleared."]);
  };

  const handleDownloadZipPackage = () => {
    const consolidatedList = bulkItems.map(item => ({
      url: item.url,
      type: item.schemaType,
      json: item.generatedSchema || ""
    }));

    const blob = new Blob([JSON.stringify(consolidatedList, null, 2)], { type: "application/json" });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `znitho-bulk-schemas-pack.json`;
    link.click();
    URL.revokeObjectURL(downloadUrl);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-6">
      
      {/* Title block */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <FileSpreadsheet className="text-[#1DBCE6] w-5 h-5 flex-shrink-0" />
          Bulk Schema Generator & CSV Upload
        </h2>
        <p className="text-xs text-slate-450 mt-1">
          Perform high-throughput crawl analyses and generate JSON-LD schema layers for hundreds of shop pages or blog URLs at once.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Bulk Url Queue form */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-150 dark:border-slate-850 space-y-4">
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Add URLs manually
            </h3>
            
            <div className="space-y-3">
              <textarea
                id="bulk-urls-textarea"
                rows={4}
                value={urlsInput}
                onChange={(e) => setUrlsInput(e.target.value)}
                placeholder="https://mysite.com/products/pro-brush&#10;https://mysite.com/products/eco-brush"
                className="w-full bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-805 text-xs rounded-lg p-3 text-slate-705 focus:outline-none focus:ring-1 focus:ring-[#1DBCE6]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">Apply Schema:</span>
                  <select
                    value={bulkSchemaType}
                    onChange={(e) => setBulkSchemaType(e.target.value)}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-205 rounded p-1.5 focus:outline-none"
                  >
                    <option value="Article">Article</option>
                    <option value="BlogPosting">BlogPosting</option>
                    <option value="Product">Product</option>
                    <option value="LocalBusiness">Local Business</option>
                    <option value="FAQPage">FAQ Page</option>
                  </select>
                </div>

                <button
                  id="btn-add-bulk-url"
                  onClick={handleAddUrls}
                  className="px-4 py-2 rounded-lg bg-[#1DBCE6] text-white hover:bg-[#15a2c9] text-xs font-bold transition-all"
                >
                  Add URLs
                </button>
              </div>
            </div>
          </div>

          {/* CSV File input option */}
          <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-150 dark:border-slate-850 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-750 dark:text-slate-350">Upload CSV template</h4>
              <p className="text-[11px] text-slate-450 leading-normal">
                Prepare columns: <code className="font-mono bg-slate-200 dark:bg-slate-900 px-1 rounded">url</code>, <code className="font-mono bg-slate-200 dark:bg-slate-900 px-1 rounded w-fit">type</code>
              </p>
            </div>
            
            <label className="cursor-pointer bg-slate-250 hover:bg-slate-300 dark:bg-slate-805 dark:hover:bg-slate-751 px-4 py-2 rounded-lg text-xs text-slate-800 dark:text-slate-200 font-semibold transition-all flex items-center gap-1.5 shadow-xs">
              <Upload className="w-3.5 h-3.5" />
              <span>Select CSV</span>
              <input
                id="bulk-csv-upload-input"
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleCsvMockUpload}
              />
            </label>
          </div>

          {/* Interactive URL items list */}
          <div className="border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="bg-slate-50 dark:bg-slate-950 px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Jobs Queue ({bulkItems.length} entities queued)
              </span>
              <button
                id="btn-clear-bulk-queue"
                onClick={handleClearBulkItems}
                className="text-xs text-red-500 hover:text-red-650 flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-850 max-h-[190px] overflow-auto">
              {bulkItems.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-400">No active URLs. Upload a CSV or insert URLs manually to start.</div>
              ) : (
                bulkItems.map((item) => (
                  <div key={item.id} className="p-3 flex items-center justify-between text-xs hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                    <div className="truncate max-w-[70%] space-y-1">
                      <p className="font-semibold text-slate-700 dark:text-slate-300 truncate">{item.url}</p>
                      <span className="text-[9px] font-mono uppercase bg-slate-100 dark:bg-slate-850 px-1.5 py-0.5 rounded text-slate-500 font-bold">
                        {item.schemaType}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.status === "idle" ? "bg-slate-100 text-slate-500" :
                        item.status === "working" ? "bg-cyan-100 dark:bg-cyan-950/70 text-cyan-600 animate-pulse" :
                        "bg-emerald-100 dark:bg-emerald-950 text-emerald-600"
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Console / Terminal logs feedback & Actions */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col h-[380px] overflow-hidden text-[#1DBCE6] font-mono text-[11px] leading-relaxed">
            <div className="border-b border-slate-900 pb-2 mb-3 flex items-center justify-between text-slate-500 uppercase font-sans text-[10px] font-bold tracking-wider">
              <span>Execution System Terminal</span>
              <span>Online</span>
            </div>

            <div className="flex-1 overflow-auto space-y-2 select-all text-slate-300">
              {batchConsole.map((line, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-slate-600">[{i+1}]</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>

            {/* Terminal Actions */}
            <div className="pt-3 border-t border-slate-900 grid grid-cols-2 gap-2 font-sans font-bold">
              <button
                id="btn-trigger-bulk-process"
                onClick={handleProcessItems}
                disabled={isProcessing || bulkItems.length === 0}
                className="w-full bg-[#1DBCE6] hover:bg-[#15a2c9] text-white py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isProcessing ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                <span>Run Batch</span>
              </button>

              <button
                id="btn-download-json-bundle"
                onClick={handleDownloadZipPackage}
                disabled={bulkItems.every(x => x.status !== "done")}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
