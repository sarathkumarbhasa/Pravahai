export const THEME = {
  colors: {
    amber: '#F5A623',
    orange: '#E8620A',
    coral: '#FF6B47',
    cyan: '#00C9B8',
    blue: '#0057FF',
    cream: '#FFFDF8',
    creamDark: '#F2EFE9',
    textDark: '#1A1A1A',
    textLight: '#555555',
  }
};

export const TECH_EVENTS = [
  { id: 't1', title: 'Chatbot Challenge', icon: '🤖', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80', desc: 'Design and deploy a functional AI chatbot. Test your NLP skills and create an intelligent conversational agent.', team: '2-3', day: 'Day 1' },
  { id: 't2', title: 'AI Trivia Quiz', icon: '🧠', image: 'https://images.unsplash.com/photo-1633613286991-611fe299c4be?auto=format&fit=crop&w=800&q=80', desc: 'A multi-round quiz testing your knowledge on Artificial Intelligence, Machine Learning, and deep tech history.', team: '1-2', day: 'Day 1' },
  { id: 't3', title: 'AI/ML Model Designing', icon: '📊', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80', desc: 'Train, optimize, and present a Machine Learning model on a provided dataset. Accuracy and efficiency win.', team: '2-4', day: 'Day 2' },
  { id: 't4', title: 'Reverse Engineering in AI', icon: '🔍', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', desc: 'Deconstruct a black-box AI system. Understand its architecture, find vulnerabilities, and explain its core logic.', team: '2-3', day: 'Day 2' }
];

export const NON_TECH_EVENTS = [
  { id: 'nt1', title: 'BGMI Tournament', icon: '🔫', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80', desc: 'Drop in, gear up, and survive. Battle Royale mobile gaming in a competitive squad format.', team: 'Squad', day: 'Day 1 & 2' },
  { id: 'nt2', title: 'FreeFire Showdown', icon: '🔥', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80', desc: 'Fast-paced Garena Free Fire battle royale action. Coordinate with your team to secure the Booyah.', team: 'Team', day: 'Day 1 & 2' },
  { id: 'nt3', title: 'Ludo Legends', icon: '🎲', image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f563?auto=format&fit=crop&w=800&q=80', desc: 'The classic board game goes competitive. Roll the dice, plan your moves, and race to the center.', team: 'Solo/Duo', day: 'Day 1 & 2' },
  { id: 'nt4', title: 'Food Without Fire', icon: '🥗', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80', desc: 'A fireless cooking challenge. Create delicious, innovative, and beautifully plated dishes without using a flame.', team: '2-3', day: 'Day 2' }
];

export const SCHEDULE_DAY_1 = [
  { time: '09:00 AM', title: 'Inaugural & Registration', desc: 'Welcome address, badge collection, and opening ceremony.' },
  { time: '10:30 AM', title: 'Chatbot Challenge Round 1', desc: 'Problem statements released. Teams begin architecture and initial coding.' },
  { time: '01:00 PM', title: 'Lunch & Networking', desc: 'Break for lunch. Connect with peers and faculty.' },
  { time: '02:30 PM', title: 'AI Trivia Quiz', desc: 'Preliminary written round followed by stage finals.' },
  { time: '04:30 PM', title: 'Non-Tech Events Begin', desc: 'Gaming tournaments (BGMI, FreeFire, Ludo) commence in designated zones.' }
];

export const SCHEDULE_DAY_2 = [
  { time: '09:30 AM', title: 'AI/ML Model Designing Sprint', desc: 'Datasets provided. Teams have 3 hours to train and optimize their models.' },
  { time: '12:30 PM', title: 'Lunch + Food Without Fire Judging', desc: 'Culinary creations are presented to the judging panel.' },
  { time: '02:00 PM', title: 'Reverse Engineering in AI', desc: 'Teams analyze the provided black-box models and present their findings.' },
  { time: '04:00 PM', title: 'Valedictory & Prize Distribution', desc: 'Closing ceremony, winner announcements, and certificate distribution.' }
];

export const PRICING = [
  { id: 'tech', type: 'Technical Event (Per Team)', amount: '₹100', highlight: false },
  { id: 'non', type: 'Non-Technical Event (Per Person)', amount: '₹50', highlight: false },
  { id: 'combo', type: 'Combo Pass (Tech + Non-Tech)', amount: '₹130', highlight: true }
];
