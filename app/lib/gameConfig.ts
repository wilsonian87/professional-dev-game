// Skill Tree RPG Game Configuration

export const DIFFICULTY_TIERS = {
  easy: { xp: 25, wildCardChance: 0.25 },    // 1:4 chance
  normal: { xp: 50, wildCardChance: 0.167 }, // 1:6 chance  
  hard: { xp: 100, wildCardChance: 0.143 }   // 1:7 chance
}

export const UNLOCK_REQUIREMENTS = {
  basic: 0,      // Starting skills
  intermediate: 500,   // First unlock tier
  advanced: 1000,      // Second unlock tier
  expert: 2500,        // Higher tier skills
  master: 4000         // Top tier mastery skills
}

export const WILD_CARD_TYPES = {
  reflect: {
    xp: 50,
    xpBuff: 1.1,  // 10% XP bonus for next question
    content: "reflection prompts"
  },
  project: {
    xp: 50, 
    xpBuff: 1.15, // 15% XP bonus for next question
    content: "simple daily intentions/exercises"
  }
}

export const SKILL_CATEGORIES = {
  experienceDesign: {
    name: "Experience Design",
    color: "#7C9885", // Sage green
    baseSkills: ["User Research", "Journey Mapping", "Prototyping"],
    advancedSkills: ["Advanced UX Strategy", "Service Design"],
    crossFunctional: ["UX Writing", "Design Systems"]
  },
  
  contentCreative: {
    name: "Content & Creative", 
    color: "#F4A261", // Sunshine
    baseSkills: ["Copywriting", "Visual Design", "Brand Voice"],
    advancedSkills: ["Advanced Copywriting", "Creative Direction"],
    crossFunctional: ["Campaign Creative", "Social Storytelling"]
  },
  
  measurement: {
    name: "Measurement",
    color: "#8B5A3C", // Earth brown
    baseSkills: ["Analytics Basics", "KPI Development", "Data Visualization"],
    advancedSkills: ["Advanced Analytics", "Predictive Modeling"],
    crossFunctional: ["Marketing Attribution", "Growth Metrics"]
  },
  
  presentation: {
    name: "Presentation Skills",
    color: "#4A5D23", // Forest dark
    baseSkills: ["Public Speaking", "Slide Design", "Storytelling"],
    advancedSkills: ["Executive Presentation", "Workshop Facilitation"],
    crossFunctional: ["Sales Presentation", "Training Delivery"]
  },
  
  enterpriseThinking: {
    name: "Enterprise Thinking",
    color: "#C73E1D", // Berry red
    baseSkills: ["Strategic Planning", "Business Acumen", "Process Design"],
    advancedSkills: ["Enterprise Architecture", "Change Management"],
    crossFunctional: ["Digital Transformation", "Innovation Strategy"]
  },
  
  crm: {
    name: "CRM & Automation",
    color: "#9333EA", // Purple
    baseSkills: ["CRM Basics", "Email Marketing", "Lead Scoring"],
    advancedSkills: ["Marketing Automation", "Customer Lifecycle"],
    crossFunctional: ["Sales Enablement", "Customer Success"]
  },
  
  media: {
    name: "Media & Channels",
    color: "#0891B2", // Cyan
    baseSkills: ["Social Media", "Paid Media", "Content Distribution"],
    advancedSkills: ["Omnichannel Strategy", "Media Planning"],
    crossFunctional: ["Influencer Marketing", "Community Building"]
  }
}

export const CROSS_FUNCTIONAL_REQUIREMENTS = {
  "UX Writing": ["User Research", "Copywriting"],
  "Campaign Creative": ["Copywriting", "Visual Design", "Strategic Planning"],
  "Marketing Attribution": ["Analytics Basics", "KPI Development", "CRM Basics"],
  "Sales Presentation": ["Public Speaking", "Slide Design", "Business Acumen"],
  "Digital Transformation": ["Strategic Planning", "Process Design", "Marketing Automation"],
  "Sales Enablement": ["CRM Basics", "Presentation Skills", "Business Acumen"],
  "Growth Metrics": ["Analytics Basics", "KPI Development", "Strategic Planning"],
  "Social Storytelling": ["Social Media", "Brand Voice", "Storytelling"],
  "Innovation Strategy": ["Strategic Planning", "Enterprise Architecture", "Process Design"],
  "Community Building": ["Social Media", "Customer Success", "Brand Voice"]
}

// Sample question database structure
export const SAMPLE_QUESTIONS = {
  experienceDesign: {
    easy: [
      {
        id: 'ux_easy_1',
        question: "What is the primary goal of user research?",
        options: ["Validate assumptions", "Increase sales", "Reduce costs", "Speed development"],
        correct: 0,
        xp: 25,
        category: 'experienceDesign'
      },
      {
        id: 'ux_easy_2',
        question: "Which tool is best for mapping user journeys?",
        options: ["Excel", "Journey Map", "PowerPoint", "Photoshop"],
        correct: 1,
        xp: 25,
        category: 'experienceDesign'
      },
      {
        id: 'ux_easy_3',
        question: "What does UX stand for?",
        options: ["User Experience", "User Exchange", "User Expert", "User Extension"],
        correct: 0,
        xp: 25,
        category: 'experienceDesign'
      }
    ],
    normal: [
      {
        id: 'ux_normal_1',
        question: "What is the difference between usability and user experience?",
        options: ["They're the same thing", "Usability is functional, UX is emotional", "UX is cheaper", "Usability is newer"],
        correct: 1,
        xp: 50,
        category: 'experienceDesign'
      },
      {
        id: 'ux_normal_2',
        question: "Which research method is best for understanding user motivations?",
        options: ["A/B testing", "Analytics review", "User interviews", "Heatmap analysis"],
        correct: 2,
        xp: 50,
        category: 'experienceDesign'
      }
    ],
    hard: [
      {
        id: 'ux_hard_1',
        question: "In service design, what is a 'touchpoint'?",
        options: ["A physical location", "Any interaction between user and service", "A digital interface", "A customer complaint"],
        correct: 1,
        xp: 100,
        category: 'experienceDesign'
      },
      {
        id: 'ux_hard_2',
        question: "How do you prioritize conflicting user needs in enterprise software?",
        options: ["Always prioritize the primary user group", "Use weighted scoring based on business impact and user frequency", "Let stakeholders vote on priorities", "Focus on the loudest user complaints"],
        correct: 1,
        xp: 100,
        category: 'experienceDesign'
      }
    ]
  },
  
  contentCreative: {
    easy: [
      {
        id: 'cc_easy_1',
        question: "What is the purpose of a brand voice?",
        options: ["To sound professional", "To be consistent across all communications", "To use big words", "To impress clients"],
        correct: 1,
        xp: 25,
        category: 'contentCreative'
      },
      {
        id: 'cc_easy_2',
        question: "What is copywriting?",
        options: ["Writing legal documents", "Creating marketing text", "Writing code", "Writing novels"],
        correct: 1,
        xp: 25,
        category: 'contentCreative'
      },
      {
        id: 'cc_easy_3',
        question: "Which color is most associated with creativity?",
        options: ["Red", "Blue", "Green", "Purple"],
        correct: 3,
        xp: 25,
        category: 'contentCreative'
      }
    ],
    normal: [
      {
        id: 'cc_normal_1',
        question: "What is the 'rule of three' in copywriting?",
        options: ["Use three adjectives", "Group ideas in threes", "Write three drafts", "Have three editors"],
        correct: 1,
        xp: 50,
        category: 'contentCreative'
      },
      {
        id: 'cc_normal_2',
        question: "What is brand identity?",
        options: ["How customers see your brand", "Your logo and colors", "The complete visual and verbal expression of your brand", "Your company name"],
        correct: 2,
        xp: 50,
        category: 'contentCreative'
      }
    ],
    hard: [
      {
        id: 'cc_hard_1',
        question: "What is the difference between brand identity and brand image?",
        options: ["They're the same", "Identity is what you create, image is what people perceive", "Identity is visual, image is verbal", "Identity is old, image is new"],
        correct: 1,
        xp: 100,
        category: 'contentCreative'
      },
      {
        id: 'cc_hard_2',
        question: "What is creative direction?",
        options: ["Managing artists", "Setting the overall creative vision and strategy for a project", "Directing commercials", "Choosing colors"],
        correct: 1,
        xp: 100,
        category: 'contentCreative'
      }
    ]
  },
  
  measurement: {
    easy: [
      {
        id: 'm_easy_1',
        question: "What does KPI stand for?",
        options: ["Key Performance Indicator", "Key Process Input", "Key Product Information", "Key Project Item"],
        correct: 0,
        xp: 25,
        category: 'measurement'
      },
      {
        id: 'm_easy_2',
        question: "What is analytics?",
        options: ["Social media", "Data analysis and insights", "Email marketing", "Graphic design"],
        correct: 1,
        xp: 25,
        category: 'measurement'
      },
      {
        id: 'm_easy_3',
        question: "What is a conversion rate?",
        options: ["Speed of website loading", "Percentage of visitors who take a desired action", "Number of page views", "Time spent on site"],
        correct: 1,
        xp: 25,
        category: 'measurement'
      }
    ],
    normal: [
      {
        id: 'm_normal_1',
        question: "What is A/B testing?",
        options: ["Testing two versions to see which performs better", "Testing website speed", "Testing user experience", "Testing mobile responsiveness"],
        correct: 0,
        xp: 50,
        category: 'measurement'
      },
      {
        id: 'm_normal_2',
        question: "What is ROI?",
        options: ["Return on Investment", "Rate of Interest", "Return on Information", "Rate of Improvement"],
        correct: 0,
        xp: 50,
        category: 'measurement'
      }
    ],
    hard: [
      {
        id: 'm_hard_1',
        question: "What is predictive analytics?",
        options: ["Analyzing past data", "Using data to predict future outcomes", "Creating charts", "Measuring performance"],
        correct: 1,
        xp: 100,
        category: 'measurement'
      },
      {
        id: 'm_hard_2',
        question: "What is attribution modeling?",
        options: ["Creating models", "Determining which marketing touchpoints contribute to conversions", "Measuring website traffic", "Analyzing user behavior"],
        correct: 1,
        xp: 100,
        category: 'measurement'
      }
    ]
  },
  
  presentation: {
    easy: [
      {
        id: 'p_easy_1',
        question: "What is public speaking?",
        options: ["Talking to friends", "Speaking to an audience", "Writing emails", "Making phone calls"],
        correct: 1,
        xp: 25,
        category: 'presentation'
      },
      {
        id: 'p_easy_2',
        question: "What is storytelling?",
        options: ["Writing books", "Narrating events in an engaging way", "Reading aloud", "Making up lies"],
        correct: 1,
        xp: 25,
        category: 'presentation'
      },
      {
        id: 'p_easy_3',
        question: "What is slide design?",
        options: ["Creating PowerPoint presentations", "Designing furniture", "Making websites", "Drawing pictures"],
        correct: 0,
        xp: 25,
        category: 'presentation'
      }
    ],
    normal: [
      {
        id: 'p_normal_1',
        question: "What is the purpose of a presentation hook?",
        options: ["To hang things on", "To grab audience attention at the start", "To end the presentation", "To show data"],
        correct: 1,
        xp: 50,
        category: 'presentation'
      },
      {
        id: 'p_normal_2',
        question: "What is workshop facilitation?",
        options: ["Running meetings", "Guiding group activities and discussions", "Teaching classes", "Managing projects"],
        correct: 1,
        xp: 50,
        category: 'presentation'
      }
    ],
    hard: [
      {
        id: 'p_hard_1',
        question: "What is executive presentation?",
        options: ["Presenting to executives", "High-level strategic presentations for senior leaders", "Presenting in suits", "Formal presentations"],
        correct: 1,
        xp: 100,
        category: 'presentation'
      },
      {
        id: 'p_hard_2',
        question: "What is sales presentation?",
        options: ["Any business presentation", "Presentations specifically designed to sell products or services", "Presenting sales data", "Presenting to sales teams"],
        correct: 1,
        xp: 100,
        category: 'presentation'
      }
    ]
  },
  
  enterpriseThinking: {
    easy: [
      {
        id: 'et_easy_1',
        question: "What is strategic planning?",
        options: ["Making daily to-do lists", "Long-term planning for organizational success", "Planning parties", "Planning vacations"],
        correct: 1,
        xp: 25,
        category: 'enterpriseThinking'
      },
      {
        id: 'et_easy_2',
        question: "What is business acumen?",
        options: ["Business knowledge", "Understanding of business fundamentals and market dynamics", "Business degree", "Business experience"],
        correct: 1,
        xp: 25,
        category: 'enterpriseThinking'
      },
      {
        id: 'et_easy_3',
        question: "What is process design?",
        options: ["Designing products", "Creating efficient workflows and procedures", "Designing websites", "Designing logos"],
        correct: 1,
        xp: 25,
        category: 'enterpriseThinking'
      }
    ],
    normal: [
      {
        id: 'et_normal_1',
        question: "What is change management?",
        options: ["Managing money", "Managing organizational transitions and transformations", "Managing people", "Managing projects"],
        correct: 1,
        xp: 50,
        category: 'enterpriseThinking'
      },
      {
        id: 'et_normal_2',
        question: "What is enterprise architecture?",
        options: ["Building design", "Designing organizational structures and systems", "Software design", "Network design"],
        correct: 1,
        xp: 50,
        category: 'enterpriseThinking'
      }
    ],
    hard: [
      {
        id: 'et_hard_1',
        question: "What is digital transformation?",
        options: ["Going paperless", "Comprehensive organizational change to leverage digital technologies", "Using computers", "Updating software"],
        correct: 1,
        xp: 100,
        category: 'enterpriseThinking'
      },
      {
        id: 'et_hard_2',
        question: "What is innovation strategy?",
        options: ["Coming up with ideas", "Systematic approach to fostering and managing innovation", "Research and development", "Product development"],
        correct: 1,
        xp: 100,
        category: 'enterpriseThinking'
      }
    ]
  },
  
  crm: {
    easy: [
      {
        id: 'crm_easy_1',
        question: "What does CRM stand for?",
        options: ["Customer Relationship Management", "Customer Record Management", "Customer Resource Management", "Customer Response Management"],
        correct: 0,
        xp: 25,
        category: 'crm'
      },
      {
        id: 'crm_easy_2',
        question: "What is email marketing?",
        options: ["Sending spam", "Targeted email campaigns to customers and prospects", "Checking email", "Writing emails"],
        correct: 1,
        xp: 25,
        category: 'crm'
      },
      {
        id: 'crm_easy_3',
        question: "What is lead scoring?",
        options: ["Grading leads", "Evaluating and ranking potential customers", "Counting leads", "Finding leads"],
        correct: 1,
        xp: 25,
        category: 'crm'
      }
    ],
    normal: [
      {
        id: 'crm_normal_1',
        question: "What is marketing automation?",
        options: ["Automatic marketing", "Using software to automate marketing tasks and workflows", "Robot marketing", "AI marketing"],
        correct: 1,
        xp: 50,
        category: 'crm'
      },
      {
        id: 'crm_normal_2',
        question: "What is customer lifecycle?",
        options: ["Customer age", "Stages a customer goes through from awareness to loyalty", "Customer journey", "Customer experience"],
        correct: 1,
        xp: 50,
        category: 'crm'
      }
    ],
    hard: [
      {
        id: 'crm_hard_1',
        question: "What is sales enablement?",
        options: ["Selling products", "Providing sales teams with tools and resources to sell effectively", "Training salespeople", "Managing sales"],
        correct: 1,
        xp: 100,
        category: 'crm'
      },
      {
        id: 'crm_hard_2',
        question: "What is customer success?",
        options: ["Customer satisfaction", "Ensuring customers achieve their desired outcomes", "Customer support", "Customer service"],
        correct: 1,
        xp: 100,
        category: 'crm'
      }
    ]
  },
  
  media: {
    easy: [
      {
        id: 'media_easy_1',
        question: "What is social media?",
        options: ["Online platforms for social interaction", "TV shows", "Newspapers", "Radio"],
        correct: 0,
        xp: 25,
        category: 'media'
      },
      {
        id: 'media_easy_2',
        question: "What is paid media?",
        options: ["Free advertising", "Advertising you pay for (ads, sponsored content)", "Social media", "Content marketing"],
        correct: 1,
        xp: 25,
        category: 'media'
      },
      {
        id: 'media_easy_3',
        question: "What is content distribution?",
        options: ["Creating content", "Getting content in front of target audiences", "Storing content", "Editing content"],
        correct: 1,
        xp: 25,
        category: 'media'
      }
    ],
    normal: [
      {
        id: 'media_normal_1',
        question: "What is omnichannel strategy?",
        options: ["Using one channel", "Integrated approach across multiple channels", "Social media only", "Paid ads only"],
        correct: 1,
        xp: 50,
        category: 'media'
      },
      {
        id: 'media_normal_2',
        question: "What is media planning?",
        options: ["Planning events", "Strategic planning of media campaigns and placements", "Planning content", "Planning budgets"],
        correct: 1,
        xp: 50,
        category: 'media'
      }
    ],
    hard: [
      {
        id: 'media_hard_1',
        question: "What is influencer marketing?",
        options: ["Marketing to influencers", "Partnering with influential people to promote products", "Celebrity endorsements", "Social media marketing"],
        correct: 1,
        xp: 100,
        category: 'media'
      },
      {
        id: 'media_hard_2',
        question: "What is community building?",
        options: ["Building houses", "Creating and nurturing online communities around brands or topics", "Social media management", "Content creation"],
        correct: 1,
        xp: 100,
        category: 'media'
      }
    ]
  }
}
