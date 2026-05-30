import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with custom user agent and safety guard
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini client successfully initialized.");
  } else {
    console.warn("Warning: GEMINI_API_KEY is not defined or is placeholder. AI actions will run in fallback simulation mode.");
  }
} catch (error) {
  console.error("Error initializing Gemini API Client:", error);
}

// Helper: Try to extract title, description, and some text from URL
async function extractUrlMetadata(targetUrl: string) {
  try {
    const formattedUrl = targetUrl.startsWith("http") ? targetUrl : `https://${targetUrl}`;
    
    // Set a timeout to prevent hanging on slow web pages
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    
    const response = await fetch(formattedUrl, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 (ZnithoSchemaCrawler)"
      }
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP status code error ${response.status}`);
    }
    
    const htmlText = await response.text();
    
    // Simple regex parsing for basic meta tags (no heavy cheerio required)
    const titleMatch = htmlText.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : "";
    
    const descMatch = htmlText.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i) ||
                      htmlText.match(/<meta\s+content=["']([\s\S]*?)["']\s+name=["']description["']/i);
    const description = descMatch ? descMatch[1].trim() : "";
    
    const ogTitleMatch = htmlText.match(/<meta\s+property=["']og:title["']\s+content=["']([\s\S]*?)["']/i);
    const ogTitle = ogTitleMatch ? ogTitleMatch[1].trim() : "";

    // Extract raw text sentences (paragraphs info, limited to first 3000 chars to avoid prompt token explosion)
    const paragraphs: string[] = [];
    const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
    let match;
    let charCount = 0;
    while ((match = pRegex.exec(htmlText)) !== null && charCount < 3000) {
      // Remove HTML tags inside paragraph
      const cleanText = match[1].replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
      if (cleanText.length > 20) {
        paragraphs.push(cleanText);
        charCount += cleanText.length;
      }
    }
    
    return {
      success: true,
      title: title || ogTitle || "Unknown Title",
      description: description || "No meta description found.",
      snippet: paragraphs.slice(0, 8).join(" "),
      url: formattedUrl
    };
  } catch (error: any) {
    console.error("URL extraction failed:", error.message);
    return {
      success: false,
      title: "",
      description: "",
      snippet: "",
      url: targetUrl,
      error: error.message || "Unable to reach website host"
    };
  }
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Endpoint: Health status and configuration check
app.get("/api/config", (req, res) => {
  res.json({
    status: "ok",
    appName: "Schema Generator by Znitho",
    hasApiKey: !!ai,
    environment: process.env.NODE_ENV || "development"
  });
});

// Endpoint: URL Meta Scanner
app.post("/api/analyze-url", async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL path parameter is required." });
  }
  
  console.log(`Analyzing URL: ${url}`);
  const result = await extractUrlMetadata(url);
  
  if (!ai) {
    // If no AI key, return meta analysis and a mock suggestion
    return res.json({
      metadata: result,
      aiRecommendation: {
        suggestedType: result.success ? (url.includes("/blog") || url.includes("/article") ? "Article" : "LocalBusiness") : "Website",
        confidence: 85,
        reason: "Recommended based on keyword filters in URL structure (Simulation Mode).",
        predictedEntities: ["Organization", "Website"]
      }
    });
  }

  try {
    const analysisPrompt = `
      You areZnitho AI SEO Core, an expert in Structured Data. 
      Analyze the following website crawl information of target URL: ${url}
      Crawl details:
      - Title: "${result.title}"
      - Meta Description: "${result.description}"
      - Text Content Sample: "${result.snippet}"
      
      Recommend the single best main schema.org structured data type from this list:
      [Organization, LocalBusiness, Article, BlogPosting, NewsArticle, Product, Review, Person, Breadcrumb, Event, Course, JobPosting, VideoObject, Recipe, Service, SoftwareApplication, WebSite, WebPage, PodcastSeries, Book, RealEstateListing]

      And provide:
      1. Suggested schema type.
      2. Confidence score (0-100%).
      3. Reason for this suggestion.
      4. List of secondary schemas that could also be nested (e.g. ['AggregateRating', 'Offer', 'Author']).
      5. Suggested target entities to extract.

      Return output in JSON format with exact properties:
      {
         "suggestedType": "schema name",
         "confidence": number,
         "reason": "explanation string",
         "predictedEntities": ["entity1", "entity2"]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: analysisPrompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const aiResText = response.text || "{}";
    const parsedRecommendation = JSON.parse(aiResText);

    res.json({
      metadata: result,
      aiRecommendation: parsedRecommendation
    });
  } catch (err: any) {
    console.error("AI Recommendation Error:", err);
    res.json({
      metadata: result,
      aiRecommendation: {
        suggestedType: "WebPage",
        confidence: 70,
        reason: `AI analysis had an issue (${err.message}). Defaulted to WebPage.`,
        predictedEntities: ["WebPage"]
      }
    });
  }
});

// Endpoint: AI Schema Generator
app.post("/api/generate-schema", async (req, res) => {
  const { schemaType, customPrompt, webContext } = req.body;
  
  if (!schemaType) {
    return res.status(400).json({ error: "schemaType parameter is required." });
  }

  const promptText = `
    Generate a modern, valid, fully compliant JSON-LD schema markup of type "http://schema.org/${schemaType}".
    
    Context Details:
    - User parameters and prompts: "${customPrompt || "No prompt details provided, generate an optimal model instance."}"
    - Page contextual details: ${JSON.stringify(webContext || {})}

    Rules:
    1. Output MUST be valid, parseable JSON-LD enclosed in a standard "@context": "https://schema.org" structure.
    2. Add appropriate modern nested schemas (e.g. if Product, include "offers" with Type "Offer", "aggregateRating" with type "AggregateRating", "review" with type "Review" if necessary).
    3. Generate realistic mock fields when details are missing, but customize it towards the provided URL/context/brand prompt.
    4. Provide the exact Schema structure in a clean JSON format.
    5. Do not include <script> tags inside the JSON. Return only the flat JSON object.
  `;

  if (!ai) {
    // Return high quality simulated template schemas in simulation mode
    return res.json({
      success: true,
      schema: {
        "@context": "https://schema.org",
        "@type": schemaType,
        "name": webContext?.title || "Simulated Znitho Enterprise",
        "url": webContext?.url || "https://example.com",
        "description": webContext?.description || "A demo generation by Znitho AI in Sandbox mode.",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://example.com/search?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      analysis: {
        schemaScore: 85,
        missingFields: ["image", "sameAs"],
        googleRichOptimized: false,
        advice: "Upgrade to dynamic live API with a valid Gemini Key in Secrets to generate customized high-fidelity metadata schemas."
      }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction: "You are Znitho Schema Engine, an AI designed specifically to write immaculate structured data schemas in flawless JSON-LD markup. Output ONLY the JSON-LD object.",
        responseMimeType: "application/json"
      }
    });

    const jsonText = response.text || "{}";
    const cleanJson = JSON.parse(jsonText);

    // Get an analysis checklist as well
    const analysisPrompt = `
      Analyze this JSON-LD schema and score it for Google Rich Results compatibility.
      Schema:
      ${jsonText}

      Suggest 2-3 optional fields that are missing, a score from 1-100, and standard warnings or improvements.
      Format the response strictly in JSON:
      {
        "schemaScore": number,
        "missingFields": ["field1", "field2"],
        "googleRichOptimized": boolean,
        "advice": "General structured SEO guidance summary"
      }
    `;

    const analysisRes = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: analysisPrompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const parsedAnalysisResult = JSON.parse(analysisRes.text || "{}");

    res.json({
      success: true,
      schema: cleanJson,
      analysis: parsedAnalysisResult
    });
  } catch (err: any) {
    console.error("AI generation failed:", err);
    res.status(500).json({ error: "AI Schema Generation failed: " + err.message });
  }
});

// Endpoint: Schema Optimizer & Fixer
app.post("/api/optimize-schema", async (req, res) => {
  const { schemaText, action } = req.body; // action: 'optimize' / 'fix'
  
  if (!schemaText) {
    return res.status(400).json({ error: "schemaText parameter is required." });
  }

  if (!ai) {
    return res.json({
      optimizedSchema: JSON.parse(schemaText),
      message: "No live Gemini client. Input is validated to be correct JSON."
    });
  }

  try {
    const prompt = `
      You are Znitho Structured Schema Optimizer. 
      Action request: [${action === "fix" ? "Fix Syntax and Missing Google Required Properties" : "Optimize for SEO Rich Snippets / Google Advanced Search Rankings"}]
      
      Look at this user-provided schema payload:
      ${schemaText}

      Provide your review:
      1. Correct any JSON syntax issues, missing trailing commas, wrong brackets, or bad types.
      2. If "optimize" action is selected, inject robust Schema recommended fields like 'image', 'brand', 'priceCurrency', 'author', 'publisher', 'reviewRating', 'datePublished', etc.
      3. Return ONLY a single valid JSON-LD structure consisting of the fixed/optimized schema. Do not output markdown, do not enclose in script tags. Output parsed JSON object directly.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const parsedJson = JSON.parse(response.text || "{}");
    res.json({
      success: true,
      optimizedSchema: parsedJson,
      message: action === "fix" ? "Fixed syntax anomalies in JSON-LD structure successfully." : "Injected critical advanced fields for rich snippet eligibility."
    });
  } catch (err: any) {
    res.status(500).json({ error: "AI Optimization failed: " + err.message });
  }
});

// Endpoint: Schema Validator
app.post("/api/validate-schema", async (req, res) => {
  const { schemaText } = req.body;
  if (!schemaText) {
    return res.status(400).json({ error: "schemaText parameter is required." });
  }

  let parsedLocally: any = null;
  let isJsonValid = false;
  let localError = "";
  try {
    parsedLocally = JSON.parse(schemaText);
    isJsonValid = true;
  } catch (err: any) {
    localError = err.message;
  }

  if (!ai) {
    return res.json({
      isValid: isJsonValid,
      score: isJsonValid ? 80 : 0,
      errors: isJsonValid ? [] : [{ message: `Invalid local JSON format: ${localError}`, line: "unknown" }],
      warnings: isJsonValid ? ["Could not perform deep schema.org tag logic audits inside simulated mode."] : [],
      advice: "Enable dynamic schema tracking by setting your Gemini API key."
    });
  }

  try {
    const prompt = `
      Validate the following schema.org JSON-LD structured data payload:
      ${schemaText}

      Perform a rigorous validation based on Google Search Central Structured Data guidelines.
      Determine:
      1. If the JSON is valid.
      2. Comprehensive validation score (0 to 100).
      3. Array of errors (for critical missing fields required for that specific schema.org type, or bad syntax).
      4. Array of warnings (recommended but omitted optional properties).
      5. Practical recommendations to make it robust for Google Rich Snippets.

      Format response strictly in JSON:
      {
         "isValid": boolean,
         "score": number,
         "errors": [{"message": "string detail", "field": "string"}],
         "warnings": ["warning detail string", "warning detail string"],
         "advice": "actionable seo guidelines advice"
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const results = JSON.parse(response.text || "{}");
    // Ensure if JSON is syntactically invalid, we enforce isValid: false
    if (!isJsonValid) {
      results.isValid = false;
      results.score = Math.min(results.score, 20);
      results.errors = results.errors || [];
      results.errors.unshift({ message: `Critical JSON parsing failure: ${localError}`, field: "syntax" });
    }

    res.json(results);
  } catch (err: any) {
    res.json({
      isValid: isJsonValid,
      score: isJsonValid ? 70 : 10,
      errors: isJsonValid ? [] : [{ message: "JSON parsing error", field: "root" }],
      warnings: ["AI validation analyzer timed out or failed. Standard local check performed."],
      advice: "Review schema properties manually on schema.org lookup structures."
    });
  }
});

// Endpoint: SEO Tools Sub-section
app.post("/api/seo-tools", async (req, res) => {
  const { toolType, context, brandName } = req.body;
  if (!toolType) {
    return res.status(400).json({ error: "toolType is required." });
  }

  if (!ai) {
    // Static SEO response simulation
    return res.json({
      result: `[Simulation Result for ${toolType}] Customized content generated for "${context || "SEO Target Topic"}" by Znitho AI Engine.`
    });
  }

  try {
    let specificPrompt = "";
    if (toolType === "meta-title") {
      specificPrompt = `Generate 5 highly clickable, SEO-friendly meta title tag options (under 60 characters) focusing on keyword/topic: "${context}". Include Brand Name: "${brandName || "Znitho"}". Format as simple bullet points.`;
    } else if (toolType === "meta-description") {
      specificPrompt = `Generate 3 professional primary SEO Meta Descriptions (between 120-155 characters) for topic: "${context}". Make them compelling with a strong call-to-action (CTA). Include Brand Name: "${brandName || "Znitho"}".`;
    } else if (toolType === "faq") {
      specificPrompt = `Generate a set of 3 extremely useful, real-world Frequently Asked Questions (FAQs) and brief clean answers based on topic or product: "${context}". Ready-to-use for Google schema injection.`;
    } else if (toolType === "breadcrumb") {
      specificPrompt = `Generate a breadcrumb navigation hierarchy string & structure based on context: "${context}". List the path elements as a simple slash structure.`;
    } else if (toolType === "entities") {
      specificPrompt = `Analyze this topic or article body: "${context}". Identify and output the top 10 core entities & SEO keywords that website owners must inject to rank on Google Rich Results. Give them in category formats.`;
    } else {
      specificPrompt = `Generate SEO improvements, keywords, or queries for topic: "${context}".`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: specificPrompt
    });

    res.json({
      success: true,
      result: response.text || "Failed to generate suggestions."
    });
  } catch (err: any) {
    res.status(500).json({ error: "Tool execution failed: " + err.message });
  }
});

// ----------------------------------------------------
// FRONTEND STATIC SERVING & VITE DEVELOPMENT MIDDLEWARE
// ----------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    // Mount Vite's HMR and dev client in Express
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Schema Generator by Znitho running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
