export const EMAIL_TEMPLATES = {
  template1: {
    name: 'Direct Problem Recognition',
    responseRate: '6-8%',
    subject: (vars) => `${vars.company}'s abandoned cart recovery opportunity`,
    body: (vars) => `Hi ${vars.firstName},

Just visited ${vars.website} and your products look incredible—the quality is obvious from the first look.

One quick observation I made: Most stores like yours leave 20-30% of purchase intent on the table because their abandoned cart emails are generic ("complete your purchase") instead of behavioral.

We recently helped a ${vars.similarBrand} recover $47K in lost revenue over 6 months using 3 specific email sequences (takes 2 weeks to set up).

Worth exploring if similar results are possible for ${vars.company}?

${vars.senderName}`
  },

  template2: {
    name: 'Social Proof + Results Focus',
    responseRate: '4-5%',
    subject: (vars) => `How ${vars.competitor} went from $12K to $35K/month in email revenue`,
    body: (vars) => `Hi ${vars.firstName},

Been working with ${vars.competitor} on their email strategy and just hit a milestone—they're now doing $35K/month in email-driven revenue.

Thought it might be relevant for ${vars.company} too, since you're in the same space with similar customer base.

Here's what we typically do in ${vars.industry}:
1. Audit current email performance
2. Design 3-5 high-converting sequences
3. Integrate with ${vars.platform}
4. Track results weekly

Most clients see 25-40% revenue lift within 90 days.

Curious if worth a conversation?

${vars.senderName}`
  },

  template3: {
    name: 'Value-First Approach',
    responseRate: '5-7%',
    subject: (vars) => `Quick question about ${vars.company}'s email strategy`,
    body: (vars) => `Hi ${vars.firstName},

I noticed you recently ${vars.recentAction} at ${vars.company}, which is great signal.

Here's what I also noticed: Your email strategy seems like it's on the back burner (last email was ${vars.lastEmailTimeframe} ago, no segmentation visible).

Most brands in ${vars.industry} lose 20-30% of revenue this way. We specialize in recovering that—our clients typically add $10K-$50K/month in email revenue.

Worth a quick call to see if similar results are possible?

${vars.senderName}`
  },

  followUp1: {
    name: 'Follow-up #1',
    subject: (vars) => `Re: ${vars.originalSubject}`,
    body: (vars) => `${vars.firstName},

Still thinking it's worth a chat?

${vars.senderName}`
  },

  followUp2: {
    name: 'Follow-up #2',
    subject: (vars) => `Last one - ${vars.specificValueProp}`,
    body: (vars) => `${vars.firstName},

Last message on this—just want to make sure it wasn't missed.

If interested, let me know and I'll send case studies. If not interested, no worries.

${vars.senderName}`
  },

  budgetObjection: {
    name: 'Budget Objection Response',
    subject: (vars) => `Re: ${vars.originalSubject}`,
    body: (vars) => `${vars.firstName},

Great question. Most of our clients make back their investment in 45 days through recovered abandoned carts.

Let's map out potential ROI for ${vars.company}. Can we jump on a 15-min call?

Here's my calendar: ${vars.calendarLink}

${vars.senderName}`
  },

  timingObjection: {
    name: 'Timing Objection Response',
    subject: (vars) => `Re: ${vars.originalSubject}`,
    body: (vars) => `${vars.firstName},

No worries! When's a better time? I can reach out in ${vars.months} months.

${vars.senderName}`
  }
};

export function selectBestTemplate(prospect) {
  // Logic to select the most appropriate template based on prospect data
  if (prospect.recentActivity && prospect.recentActivity.includes('launch')) {
    return 'template3';
  }

  if (prospect.competitors && prospect.competitors.length > 0) {
    return 'template2';
  }

  return 'template1'; // Default to highest performing template
}
