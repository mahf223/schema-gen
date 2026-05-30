import { useState } from "react";
import { Sparkles, Copy, Check, Lightbulb, Heading, FileText, HelpCircle, FolderTree, Target } from "lucide-react";

export default function SeoTools() {
  const [activeTool, setActiveTool] = useState<"title" | "desc" | "faq" | "breadcrumb" | "entities">("title");
  const [topicInput, setTopicInput] = useState<string>("");
  const [brandInput, setBrandInput] = useState<string>("Znitho");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [toolResult, setToolResult] = useState<string>("");
  const [copiedState, setCopiedState] = useState<boolean>(false);

  const handleRunSeoTool = async () => {
    if (!topicInput) return;
    setIsGenerating(true);
    try {
      const toolMap: Record<string, string> = {
        title: "meta-title",
        desc: "meta-description",
        faq: "faq",
        breadcrumb: "breadcrumb",
        entities: "entities"
      };

      const res = await fetch("/api/seo-tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolType: toolMap[activeTool],
          context: topicInput,
          brandName: brandInput
        })
      });
      const data = await res.json();
      setToolResult(data.result || "No response received.");
    } catch (e: any) {
      console.error(e);
      setToolResult(`Formatting failed: ${e.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(toolResult);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs space-y-6">
      
      {/* Tool Headers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">SEO & Meta Enhancement Suite</h2>
          <p className="text-xs text-slate-450 mt-1">
            Complement your schema with optimized headings, faq fragments and Google entities mapping elements.
          </p>
        </div>

        {/* Mini tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-100 dark:border-slate-850">
          <button
            onClick={() => { setActiveTool("title"); setToolResult(""); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTool === "title" ? "bg-[#1DBCE6] text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <Heading className="w-3.5 h-3.5" />
            Meta Titles
          </button>

          <button
            onClick={() => { setActiveTool("desc"); setToolResult(""); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTool === "desc" ? "bg-[#1DBCE6] text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Descriptions
          </button>

          <button
            onClick={() => { setActiveTool("faq"); setToolResult(""); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTool === "faq" ? "bg-[#1DBCE6] text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ Builder
          </button>

          <button
            onClick={() => { setActiveTool("breadcrumb"); setToolResult(""); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTool === "breadcrumb" ? "bg-[#1DBCE6] text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <FolderTree className="w-3.5 h-3.5" />
            Breadcrumbs
          </button>

          <button
            onClick={() => { setActiveTool("entities"); setToolResult(""); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTool === "entities" ? "bg-[#1DBCE6] text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            LSI Entities
          </button>
        </div>
      </div>

      {/* Inputs configured dynamically */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div className="md:col-span-8 space-y-2">
          <label className="text-xs font-bold text-slate-550 dark:text-slate-400 capitalize">
            {activeTool === "entities" ? "Paste Article Content or Topic *" : "Enter Primary Focus Keyword / URL Context *"}
          </label>
          <input
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder={
              activeTool === "title" ? "e.g. cloud hosting reviews for nodejs" :
              activeTool === "desc" ? "e.g. affordable organic pet food delivery standard" :
              activeTool === "faq" ? "e.g. solar energy tax credits qualification" :
              activeTool === "breadcrumb" ? "e.g. blog > technology > security > tokens" :
              "e.g. paste your article body or describe the website focus keywords"
            }
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-805 text-slate-700 dark:text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-[#1DBCE6]"
          />
        </div>

        <div className="md:col-span-4 space-y-2">
          <label className="text-xs font-bold text-slate-550 dark:text-slate-400">Brand Name</label>
          <input
            type="text"
            value={brandInput}
            onChange={(e) => setBrandInput(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-805 text-slate-700 dark:text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-[#1DBCE6]"
          />
        </div>
      </div>

      {/* Submit Trigger */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleRunSeoTool}
          disabled={isGenerating || !topicInput}
          className="bg-[#1DBCE6] hover:bg-[#15a2c9] hover:shadow-md text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 transition-all disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              AI Synthesizing Target Nodes...
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              Optimize and Generate Schema Anchor points
            </>
          )}
        </button>
      </div>

      {/* Result presentation area */}
      {toolResult && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <span className="text-xs font-bold text-[#1DBCE6] uppercase tracking-wider flex items-center gap-1">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              AI Recommendations Result
            </span>
            <button
              onClick={handleCopy}
              className="px-3 py-1 rounded bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs text-slate-605 transition-all flex items-center gap-1"
            >
              {copiedState ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedState ? "Copied" : "Copy Result"}
            </button>
          </div>

          <div className="text-xs font-medium text-slate-700 dark:text-slate-350 leading-relaxed whitespace-pre-line bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-xl">
            {toolResult}
          </div>

          <p className="text-[11px] text-slate-400">
            * These recommendations are created using real-time search engine entities analysis. Perfect for WP/Shopify insertion.
          </p>
        </div>
      )}

    </div>
  );
}
