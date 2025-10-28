import { Quest } from '../types';

export const allQuests: Quest[] = [
    // Dropshipping
    { 
        id: 'ds1', 
        title: 'What is the first step in finding a winning product according to the "Ecom King" video?', 
        completed: false, 
        category: 'Dropshipping',
        options: ['Spy on competitors', 'Brainstorm niches', 'Check AliExpress trends', 'Use a product research tool'],
        correctAnswerIndex: 3,
        source: 'Video: 7-Figure Shopify Store'
    },
    { 
        id: 'ds2', 
        title: 'According to "Dotcom Secrets", what is a "value ladder"?', 
        completed: false, 
        category: 'Dropshipping',
        options: ['A customer support script', 'A way to map out your products/services in ascending order of value and price', 'A sales team hierarchy', 'A type of Facebook ad campaign'],
        correctAnswerIndex: 1,
        source: 'Book: Dotcom Secrets'
    },
    { 
        id: 'ds3', 
        title: 'Which platform is most commonly associated with dropshipping ads?', 
        completed: false, 
        category: 'Dropshipping',
        options: ['LinkedIn', 'Pinterest', 'Facebook/Instagram', 'Reddit'],
        correctAnswerIndex: 2,
        source: 'Course: Facebook Ads Blueprint'
    },
    
    // YouTube
    { 
        id: 'yt1', 
        title: 'What is the "Hook, Story, Offer" framework from the YouTube course?', 
        completed: false, 
        category: 'YouTube',
        options: ['A video editing technique', 'A way to structure a compelling video script', 'A YouTube channel branding guide', 'A method for thumbnail design'],
        correctAnswerIndex: 1,
        source: 'Video: Script Videos That Go Viral'
    },
    { 
        id: 'yt2', 
        title: 'From the article, what is one major trend in the Creator Economy?', 
        completed: false, 
        category: 'YouTube',
        options: ['Decline of short-form video', 'Creators monetizing directly from their audience', 'Less brand sponsorships', 'Moving away from niche content'],
        correctAnswerIndex: 1,
        source: 'Article: The Creator Economy'
    },
    { 
        id: 'yt3', 
        title: 'What does Gary Vaynerchuk emphasize in "Crushing It!" for building a personal brand?', 
        completed: false, 
        category: 'YouTube',
        options: ['Authenticity and documenting your journey', 'Only showing successes', 'Copying what is popular', 'Hiring a large team immediately'],
        correctAnswerIndex: 0,
        source: 'Book: Crushing It!'
    },

    // Trading
    { 
        id: 'tr1', 
        title: 'What is a key difference between support and resistance in trading?', 
        completed: false, 
        category: 'Trading',
        options: ['Support is a price floor, resistance is a price ceiling', 'Support is for long-term, resistance is for short-term', 'They are the same thing', 'Support is buying, resistance is selling'],
        correctAnswerIndex: 0,
        source: 'Course: Technical Analysis Masterclass'
    },
    { 
        id: 'tr2', 
        title: 'Who is the author of "The Intelligent Investor"?', 
        completed: false, 
        category: 'Trading',
        options: ['Warren Buffett', 'Peter Lynch', 'George Soros', 'Benjamin Graham'],
        correctAnswerIndex: 3,
        source: 'Book: The Intelligent Investor'
    },
    { 
        id: 'tr3', 
        title: 'What is one common fear for traders mentioned in the Investopedia article?', 
        completed: false, 
        category: 'Trading',
        options: ['Fear of Missing Out (FOMO)', 'Fear of success', 'Fear of technology', 'Fear of learning'],
        correctAnswerIndex: 0,
        source: 'Article: Overcoming Trading Fear'
    },

    // Mindset / General
    { 
        id: 'gen1', 
        title: 'What is the main principle of "Atomic Habits"?', 
        completed: false, 
        category: 'Mindset',
        options: ['Making large, drastic changes', 'Focusing only on goals', 'Small, incremental improvements compound over time', 'Motivation is more important than habits'],
        correctAnswerIndex: 2,
        source: 'Book: Atomic Habits'
    },
    { 
        id: 'gen2', 
        title: 'Describe the difference between a growth and fixed mindset.', 
        completed: false, 
        category: 'Mindset',
        options: ['They are personality types you are born with', 'Fixed mindset believes abilities are static; growth mindset believes they can be developed', 'Growth mindset is about business growth only', 'There is no difference'],
        correctAnswerIndex: 1,
        source: 'Article: Growth vs. Fixed Mindset'
    },
    { 
        id: 'gen3', 
        title: 'A 2-minute check-in with your Coach is an example of what?', 
        completed: false, 
        category: 'General',
        options: ['A "keystone habit"', 'A waste of time', 'A difficult task', 'A long-term goal'],
        correctAnswerIndex: 0,
        source: 'General Knowledge'
    },
];