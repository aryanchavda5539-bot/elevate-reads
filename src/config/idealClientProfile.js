export const IDEAL_CLIENT_PROFILE = {
  company: {
    platforms: ['Shopify', 'WooCommerce', 'Custom eCommerce'],
    revenueMin: 200000,
    revenueMax: 2000000,
    employeeCountMin: 2,
    employeeCountMax: 15,
    ageMin: 1,
    ageMax: 5,
    locations: ['US', 'UK', 'Canada', 'Australia'],
    industries: [
      'Fashion',
      'Beauty',
      'Health/Supplements',
      'Skincare',
      'Fitness',
      'Home & Living'
    ]
  },

  emailList: {
    subscribersMin: 5000,
    emailFrequency: 'Less than 1x per week',
    engagement: 'Poor',
    segmentation: 'Little to none'
  },

  decisionMaker: {
    titles: [
      'Founder',
      'Owner',
      'Head of Marketing',
      'Marketing Manager',
      'CEO',
      'CMO'
    ],
    ageMin: 25,
    ageMax: 45,
    goals: [
      '2x revenue within 12 months',
      'Reduce paid ad dependency',
      'Increase customer retention'
    ],
    painPoints: [
      'Abandoned cart recovery',
      'Customer retention',
      'Low email engagement',
      'Poor conversion rates'
    ],
    budgetMin: 2000,
    budgetMax: 5000
  },

  disqualifiers: [
    'revenue < $150K',
    'revenue > $3M',
    'subscribers < 2000',
    'Advanced email automation already in use',
    'B2B SaaS',
    'Government/Non-profit',
    'Already receiving email marketing services'
  ]
};

export function matchesICP(prospect) {
  const checks = {
    revenue: prospect.revenue >= IDEAL_CLIENT_PROFILE.company.revenueMin &&
             prospect.revenue <= IDEAL_CLIENT_PROFILE.company.revenueMax,
    employees: prospect.employees >= IDEAL_CLIENT_PROFILE.company.employeeCountMin &&
               prospect.employees <= IDEAL_CLIENT_PROFILE.company.employeeCountMax,
    location: IDEAL_CLIENT_PROFILE.company.locations.includes(prospect.location),
    industry: IDEAL_CLIENT_PROFILE.company.industries.includes(prospect.industry),
    subscribers: prospect.emailSubscribers >= IDEAL_CLIENT_PROFILE.emailList.subscribersMin,
    title: IDEAL_CLIENT_PROFILE.decisionMaker.titles.some(title =>
      prospect.title?.toLowerCase().includes(title.toLowerCase())
    )
  };

  return Object.values(checks).every(check => check === true);
}
