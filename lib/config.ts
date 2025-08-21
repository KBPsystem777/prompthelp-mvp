// Sitecore-ready configuration for static content
export const siteConfig = {
  name: "PromptHelp.AI",
  description:
    "The next-generation marketplace for AI prompts, workflows, and deployable agents",
  hero: {
    title: "PromptHelp.AI - AI Prompt Marketplace",
    subtitle:
      "Discover, buy, and sell AI prompts, workflows, and deployable agents",
    description:
      "Join thousands of creators and businesses building the future of AI automation",
    ctaButtons: {
      primary: "Browse Workflows",
      secondary: "Become a Seller",
    },
  },
  navigation: {
    main: [
      { name: "Browse", href: "/browse" },
      { name: "Sell", href: "/dashboard" },
      { name: "About", href: "/about" },
    ],
  },
  categories: [
    { id: "prompts", name: "Prompts", description: "Ready-to-use AI prompts" },
    {
      id: "workflows",
      name: "Workflows",
      description: "Complete automation workflows",
    },
    { id: "agents", name: "Agents", description: "Deployable AI agents" },
  ],
};

export const mockData = {
  featuredItems: [
    {
      id: "1",
      title: "E-commerce Customer Service Agent",
      description:
        "Complete AI agent for handling customer inquiries, order tracking, and support tickets",
      category: "agents",
      price: 299,
      seller: "AI Solutions Co",
      rating: 4.8,
      downloads: 1250,
      image: "/ai-customer-service-dashboard.png",
    },
    {
      id: "2",
      title: "Content Marketing Workflow",
      description:
        "End-to-end workflow for generating blog posts, social media content, and SEO optimization",
      category: "workflows",
      price: 149,
      seller: "Marketing Pros",
      rating: 4.9,
      downloads: 2100,
      image: "/content-marketing-automation.png",
    },
    {
      id: "3",
      title: "Advanced Coding Prompts Pack",
      description:
        "50+ premium prompts for code generation, debugging, and architecture planning",
      category: "prompts",
      price: 49,
      seller: "DevMaster",
      rating: 4.7,
      downloads: 5600,
      image: "/coding-prompts-interface.png",
    },
  ],
  allItems: [
    // Include featured items plus more
    {
      id: "4",
      title: "Sales Lead Qualification Agent",
      description:
        "Intelligent agent that qualifies leads, schedules meetings, and updates CRM",
      category: "agents",
      price: 199,
      seller: "SalesBot Inc",
      rating: 4.6,
      downloads: 890,
      image: "/sales-automation-dashboard.png",
    },
    {
      id: "5",
      title: "Social Media Automation Workflow",
      description:
        "Complete workflow for content creation, scheduling, and engagement tracking",
      category: "workflows",
      price: 99,
      seller: "Social Guru",
      rating: 4.5,
      downloads: 1800,
      image: "/social-media-automation.png",
    },
    {
      id: "6",
      title: "Creative Writing Prompts Collection",
      description:
        "100+ prompts for storytelling, character development, and creative writing",
      category: "prompts",
      price: 29,
      seller: "StoryWeaver",
      rating: 4.8,
      downloads: 3200,
      image: "/creative-writing-interface.png",
    },
  ],
};
