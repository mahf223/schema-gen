import { useState } from "react";
import { Sparkles, Copy, Check, Terminal, Heart, ArrowUpRight, CloudLightning, Bookmark } from "lucide-react";

interface TemplateLibraryProps {
  onApplyTemplate: (schemaType: string, templateJson: any) => void;
}

interface TemplateItem {
  id: string;
  name: string;
  type: string;
  category: "Business" | "E-commerce" | "Blogs & Media" | "Tech & Local";
  description: string;
  json: any;
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "corp-org",
    name: "Enterprise Corporate Brand",
    type: "Organization",
    category: "Business",
    description: "Highly detailed schema listing business entity information, customer services numbers, and social media references.",
    json: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Znitho International Corp",
      "alternateName": "Znitho",
      "url": "https://znitho.com",
      "logo": "https://znitho.com/assets/logo.png",
      "contactPoint": [{
        "@type": "ContactPoint",
        "telephone": "+1-800-555-4122",
        "contactType": "customer service",
        "areaServed": "US",
        "availableLanguage": ["en", "es"]
      }],
      "sameAs": [
        "https://www.facebook.com/znitho",
        "https://www.twitter.com/znitho",
        "https://linkedin.com/company/znitho"
      ]
    }
  },
  {
    id: "shopify-product",
    name: "Shopify E-commerce Listing",
    type: "Product",
    category: "E-commerce",
    description: "Configured for product pages. Injects Merchant Google Shopping data, price brackets, stock quantities, and user reviews.",
    json: {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Znitho Aero Smart Shoes",
      "image": [
        "https://znitho.com/products/shoes-blue.jpg",
        "https://znitho.com/products/shoes-back.jpg"
      ],
      "description": "Ergonomic mesh trainers featuring integrated digital counters and orthopedic foot cushions.",
      "sku": "ZN-SHOES-AERO-01",
      "mpn": "925872",
      "brand": {
        "@type": "Brand",
        "name": "Znitho"
      },
      "offers": {
        "@type": "Offer",
        "url": "https://znitho.com/products/aero-shoes",
        "priceCurrency": "USD",
        "price": "149.00",
        "priceValidUntil": "2027-12-31",
        "itemCondition": "https://schema.org/NewCondition",
        "availability": "https://schema.org/InStock",
        "seller": {
          "@type": "Organization",
          "name": "Znitho Retail"
        }
      }
    }
  },
  {
    id: "local-seo",
    name: "Dental Clinic Local Business",
    type: "LocalBusiness",
    category: "Tech & Local",
    description: "Incorporate geographic coordinates, working days/hours, address lists, and specific contact options for map snippets.",
    json: {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": "Znitho Dental Arts Group",
      "image": "https://znitho.com/dentistry-clinic.jpg",
      "@id": "https://znitho.com/#clinic",
      "url": "https://znitho.com/dental-arts",
      "telephone": "+1-202-555-0177",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "360 Pennsylvania Ave NW",
        "addressLocality": "Washington",
        "addressRegion": "DC",
        "postalCode": "20001",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 38.8931,
        "longitude": -77.0189
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "17:00"
        }
      ]
    }
  },
  {
    id: "wordpress-article",
    name: "WP Blog Posting Structure",
    type: "BlogPosting",
    category: "Blogs & Media",
    description: "Structured metadata for news articles, blogs, and posts to achieve Google News inclusion and Discover views.",
    json: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "10 Key Growth Strategies for Enterprise SEO in 2026",
      "image": "https://znitho.com/blog/growth-seo.jpg",
      "author": {
        "@type": "Person",
        "name": "Almahfuz Znitho",
        "jobTitle": "Principal SEO Specialist",
        "url": "https://znitho.com/authors/almahfuz"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Znitho Digital Press",
        "logo": {
          "@type": "ImageObject",
          "url": "https://znitho.com/assets/logo.png"
        }
      },
      "datePublished": "2026-05-30T04:00:00Z",
      "dateModified": "2026-05-30T04:27:00Z"
    }
  },
  {
    id: "faq-rich",
    name: "High-CTR Google FAQ Accents",
    type: "FAQPage",
    category: "Blogs & Media",
    description: "Includes simple matching structured FAQs ensuring search results display drop-down selectors under your Google title.",
    json: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Schema JSON-LD?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "JSON-LD stands for JavaScript Object Notation for Linked Data. It is a structured format designed to easily express entity networks and metadata to search engine bots."
          }
        },
        {
          "@type": "Question",
          "name": "Does adding Schema markup guarantee rich snippets on Google?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, Google algorithms decide whether to present rich outcomes depending on page credibility limits, domain rating thresholds, and query intent relevance scores."
          }
        }
      ]
    }
  },
  {
    id: "education-course",
    name: "Online Course Curriculum",
    type: "Course",
    category: "Tech & Local",
    description: "Structure courses, syllabus timelines, bootcamps details and certification rewards to populate learning nodes on search.",
    json: {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Architecting Scalable SEO Environments",
      "description": "A intensive 12-week course outlining structured entity engineering, bulk JSON automation, and core crawl budget systems.",
      "provider": {
        "@type": "Organization",
        "name": "Znitho Academy",
        "sameAs": "https://znitho.com"
      }
    }
  }
];

export default function TemplateLibrary({ onApplyTemplate }: TemplateLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ["All", "Business", "E-commerce", "Blogs & Media", "Tech & Local"];

  const filteredTemplates = activeCategory === "All"
    ? TEMPLATES
    : TEMPLATES.filter((t) => t.category === activeCategory);

  const handleCopy = (id: string, json: any) => {
    navigator.clipboard.writeText(JSON.stringify(json, null, 2));
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="templates-library-view" className="space-y-6">
      {/* Search and Categories bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Structured Data Template Library</h2>
          <p className="text-xs text-slate-400 mt-1">
            One-click validated templates designed for rapid personalization. Click Apply to load it into the active workspace.
          </p>
        </div>

        {/* Category badges */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                activeCategory === cat
                  ? "bg-[#1DBCE6] text-white shadow-xs"
                  : "bg-slate-50 dark:bg-slate-950 text-slate-500 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-[#1DBCE6]/30 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-[#1DBCE6] bg-[#1DBCE6]/10 px-2.5 py-0.5 rounded-full">
                  {template.type}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase">{template.category}</span>
              </div>
              
              <h3 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-[#1DBCE6] transition-colors flex items-center gap-1.5">
                <Bookmark className="w-4 h-4" />
                {template.name}
              </h3>

              <p className="text-xs text-slate-500 leading-relaxed dark:text-slate-400 text-ellipsis line-clamp-3">
                {template.description}
              </p>
            </div>

            {/* Template JSON Mini-block */}
            <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-3 border border-slate-100 dark:border-slate-850 h-[100px] overflow-hidden relative">
              <pre className="text-[9px] font-mono text-slate-450 dark:text-slate-500 whitespace-pre">
                {JSON.stringify(template.json, null, 2)}
              </pre>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent pointer-events-none" />
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => handleCopy(template.id, template.json)}
                className="flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-150 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 transition-all"
              >
                {copiedId === template.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-550" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Template
                  </>
                )}
              </button>

              <button
                onClick={() => onApplyTemplate(template.type, template.json)}
                className="flex items-center justify-center gap-1 px-3 py-2 text-xs font-bold rounded-lg bg-[#1DBCE6]/10 hover:bg-[#1DBCE6] text-[#1DBCE6] hover:text-white transition-all duration-200"
              >
                <CloudLightning className="w-3.5 h-3.5" />
                Apply Workspace
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
