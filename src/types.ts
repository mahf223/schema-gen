export type UserRole = "Free" | "Pro" | "Agency";

export interface UserStats {
  schemasGenerated: number;
  creditsUsed: number;
  creditsMax: number;
}

export interface SavedSchema {
  id: string;
  name: string;
  type: string;
  schemaJson: string;
  updatedAt: string;
  urlContext?: string;
  score?: number;
}

export interface SchemaTypeDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  recommendedFields: string[];
  optionalFields: string[];
}

export const SUPPORTED_SCHEMAS: SchemaTypeDefinition[] = [
  {
    id: "Organization",
    name: "Organization",
    description: "Standard corporate details, business entity, brand, contacts, and social links.",
    icon: "Building2",
    recommendedFields: ["name", "url", "logo", "contactPoint", "sameAs"],
    optionalFields: ["address", "email", "telephone", "foundingDate", "founders"]
  },
  {
    id: "LocalBusiness",
    name: "Local Business",
    description: "Specific physical franchise store, medical clinic, branch storefront with geolocations, hours.",
    icon: "MapPin",
    recommendedFields: ["name", "image", "address", "telephone", "priceRange", "geo"],
    optionalFields: ["openingHours", "url", "paymentAccepted", "menu", "logo"]
  },
  {
    id: "Article",
    name: "Article",
    description: "General written article, documentation page, news event, or technical piece.",
    icon: "FileText",
    recommendedFields: ["headline", "image", "datePublished", "author", "publisher"],
    optionalFields: ["dateModified", "description", "mainEntityOfPage", "articleBody"]
  },
  {
    id: "BlogPosting",
    name: "Blog Posting",
    description: "Ideal for blogging columns, wordpress articles, or online write-ups.",
    icon: "PenTool",
    recommendedFields: ["headline", "author", "datePublished", "image", "publisher"],
    optionalFields: ["description", "dateModified", "articleBody", "keywords"]
  },
  {
    id: "NewsArticle",
    name: "News Article",
    description: "Highly time-sensitive media publication, journalism stories, press releases.",
    icon: "Newspaper",
    recommendedFields: ["headline", "image", "datePublished", "author", "publisher"],
    optionalFields: ["dateModified", "description", "mainEntityOfPage", "printSection"]
  },
  {
    id: "FAQPage",
    name: "FAQ Schema",
    description: "Frequently Asked Questions structure that targets rich answer boxes on Google Search.",
    icon: "HelpCircle",
    recommendedFields: ["mainEntity"],
    optionalFields: ["name"]
  },
  {
    id: "HowTo",
    name: "HowTo Schema",
    description: "Tutorial steps, guides, tools needed, required times, and sequential visual elements.",
    icon: "CheckSquare",
    recommendedFields: ["name", "step", "totalTime", "supply", "tool"],
    optionalFields: ["description", "image", "estimatedCost"]
  },
  {
    id: "Product",
    name: "Product",
    description: "Product model for e-commerce, Shopify items, price specs, offers, and inventory.",
    icon: "ShoppingBag",
    recommendedFields: ["name", "image", "offers", "review", "brand", "aggregateRating"],
    optionalFields: ["description", "sku", "mpn", "color", "gtin13"]
  },
  {
    id: "Review",
    name: "Review Schema",
    description: "Single review of books, movies, items, restaurants, or online commodities.",
    icon: "MessageSquare",
    recommendedFields: ["itemReviewed", "author", "reviewRating"],
    optionalFields: ["publisher", "datePublished", "name", "reviewBody"]
  },
  {
    id: "AggregateRating",
    name: "Aggregate Rating",
    description: "Aggregated stars, ratings summary, rating range, and rating counts.",
    icon: "Star",
    recommendedFields: ["ratingValue", "author", "bestRating", "worstRating", "ratingCount"],
    optionalFields: ["reviewCount"]
  },
  {
    id: "Person",
    name: "Person / Author",
    description: "Individual details, key works, achievements, social handles, and professional occupation.",
    icon: "User",
    recommendedFields: ["name", "url", "jobTitle", "sameAs"],
    optionalFields: ["image", "worksFor", "birthPlace", "nationality"]
  },
  {
    id: "BreadcrumbList",
    name: "Breadcrumb Schema",
    description: "Page hierarchy tracking for clean URLs representation inside Google SERP.",
    icon: "FolderTree",
    recommendedFields: ["itemListElement"],
    optionalFields: ["name"]
  },
  {
    id: "Event",
    name: "Event Schema",
    description: "Concerts, virtual keynotes, local festivals, online webinars, and specific entry ticket specs.",
    icon: "Calendar",
    recommendedFields: ["name", "startDate", "location", "offers", "endDate"],
    optionalFields: ["description", "image", "performer", "eventStatus"]
  },
  {
    id: "Course",
    name: "Course Schema",
    description: "Educational syllabus, university lectures, online bootcamps, and curriculum details.",
    icon: "GraduationCap",
    recommendedFields: ["name", "description", "publisher"],
    optionalFields: ["provider", "hasCourseInstance", "about"]
  },
  {
    id: "JobPosting",
    name: "Job Posting",
    description: "Careers page, salary values, job position, location specs, and company info.",
    icon: "Briefcase",
    recommendedFields: ["title", "description", "datePosted", "validThrough", "jobLocation"],
    optionalFields: ["baseSalary", "employmentType", "hiringOrganization"]
  },
  {
    id: "VideoObject",
    name: "Video Schema",
    description: "YouTube links, direct video assets, timestamped clips, transcripts, and thumbnails.",
    icon: "Video",
    recommendedFields: ["name", "description", "thumbnailUrl", "uploadDate", "contentUrl"],
    optionalFields: ["duration", "embedUrl", "interactionStatistic"]
  },
  {
    id: "Recipe",
    name: "Recipe Schema",
    description: "Culinary listings, cook times, ingredients list, cooking guidelines, calories, and images.",
    icon: "BookOpen",
    recommendedFields: ["name", "recipeIngredient", "recipeInstructions", "author", "image"],
    optionalFields: ["prepTime", "cookTime", "nutrition", "recipeYield"]
  },
  {
    id: "Service",
    name: "Service Schema",
    description: "Commercial services, offers, provider details, service bounds, and rating reviews.",
    icon: "Pocket",
    recommendedFields: ["serviceType", "provider", "areaServed"],
    optionalFields: ["offers", "aggregateRating", "slogan"]
  },
  {
    id: "SoftwareApplication",
    name: "Software App",
    description: "Web apps, mobile apps, SaaS tools with supported OS, pricing, and download links.",
    icon: "Monitor",
    recommendedFields: ["name", "operatingSystem", "applicationCategory", "offers"],
    optionalFields: ["softwareVersion", "aggregateRating", "fileSize"]
  },
  {
    id: "WebSite",
    name: "Website Schema",
    description: "Main domain level structure emphasizing target sitelink search box actions.",
    icon: "Globe",
    recommendedFields: ["name", "url", "potentialAction"],
    optionalFields: ["alternateName"]
  },
  {
    id: "WebPage",
    name: "WebPage Schema",
    description: "Specific internal pages detailing key themes, main page entities, and secondary links.",
    icon: "File",
    recommendedFields: ["name", "url", "isPartOf"],
    optionalFields: ["about", "primaryImageOfPage", "breadcrumb"]
  }
];
