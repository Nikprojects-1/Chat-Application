/* NexusChat - Comprehensive Demo Dataset */
const DemoData = (() => {
  const COLORS = ['#7C3AED', '#06B6D4', '#22C55E', '#F59E0B', '#EF4444', '#EC4899', '#8B5CF6', '#14B8A6', '#F97316', '#6366F1'];
  const FIRST = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Quinn', 'Avery', 'Blake', 'Cameron', 'Dakota', 'Emery', 'Finley', 'Harper', 'Indigo', 'Jules', 'Kai', 'Logan', 'Marley', 'Nova', 'Ocean', 'Parker', 'Reese', 'Sage', 'Skyler'];
  const LAST = ['Chen', 'Patel', 'Kim', 'Rivera', 'Nguyen', 'Brooks', 'Hayes', 'Foster', 'Reed', 'Cole', 'Ward', 'Bell', 'Gray', 'Fox', 'Lane', 'Stone', 'Marsh', 'Cross', 'Vale', 'North'];
  const STATUSES = ['online', 'offline', 'away', 'dnd', 'online', 'online', 'offline', 'online'];
  const MSG_TEMPLATES = [
    'Hey, are we still on for the meeting?',
    'Just pushed the latest updates to staging.',
    'Can you review the design mockups?',
    'The deployment went smoothly!',
    'Thanks for the quick response!',
    'I will send the documents shortly.',
    'Great work on the presentation!',
    'Let me know when you are free to chat.',
    'The analytics look promising this week.',
    'Should we schedule a sync call?',
    'I found a bug in the notification module.',
    'The new feature is ready for QA.',
    'Happy to help with the integration.',
    'Conference room booked for 3 PM.',
    'Sharing the project roadmap now.',
    'Voice message recorded - please listen.',
    'Poll created: Which design do you prefer?',
    'Reacted with thumbs up to your message.',
    'Pinned an important announcement.',
    'Archived the old conversation thread.'
  ];
  const ROOM_TYPES = ['Study Group', 'Gaming', 'Workspace', 'Community', 'Social'];
  const ROOM_NAMES = [
    'Dev Squad Alpha', 'Design Collective', 'Weekend Gamers', 'Study Hall 204',
    'Product Launch HQ', 'Open Source Contributors', 'Music Lovers', 'Fitness Crew',
    'Book Club Readers', 'Startup Founders', 'AI Researchers', 'Photo Walk Society',
    'Code Review Circle', 'Marketing Brainstorm', 'Remote Workers Lounge',
    'Language Exchange', 'Film Critics Club', 'Crypto Discussion', 'Garden Enthusiasts',
    'Travel Planners United', 'Chess Masters', 'Cooking Adventures', 'Pet Parents',
    'Science Fiction Fans', 'Urban Sketchers'
  ];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  function generateUsers(count = 80) {
    const users = [];
    for (let i = 0; i < count; i++) {
      const first = FIRST[i % FIRST.length];
      const last = LAST[Math.floor(i / FIRST.length) % LAST.length];
      const name = `${first} ${last}`;
      users.push({
        id: `user_${i + 1}`,
        name,
        initials: `${first[0]}${last[0]}`,
        color: COLORS[i % COLORS.length],
        status: STATUSES[i % STATUSES.length],
        lastSeen: i % 3 === 0 ? 'Active now' : i % 3 === 1 ? `${rand(1, 59)} min ago` : `${rand(1, 24)} hours ago`,
        bio: pick(['Building the future.', 'Coffee enthusiast.', 'Always learning.', 'Remote worker.', 'Tech explorer.']),
        email: `${first.toLowerCase()}.${last.toLowerCase()}@demo.platform`,
        role: pick(['Member', 'Admin', 'Moderator', 'Guest']),
        messagesCount: rand(50, 2500),
        joined: `2024-${String(rand(1, 12)).padStart(2, '0')}-${String(rand(1, 28)).padStart(2, '0')}`
      });
    }
    return users;
  }

  function generateMessages(count, users, chatId) {
    const messages = [];
    const types = ['text', 'text', 'text', 'image', 'file', 'voice', 'text'];
    for (let i = 0; i < count; i++) {
      const user = pick(users);
      const isSent = i % 3 === 0;
      const type = types[i % types.length];
      const hoursAgo = rand(0, 168);
      const date = new Date(Date.now() - hoursAgo * 3600000 - rand(0, 59) * 60000);
      messages.push({
        id: `msg_${chatId}_${i}`,
        chatId,
        userId: isSent ? 'current_user' : user.id,
        userName: isSent ? 'You' : user.name,
        initials: isSent ? 'YO' : user.initials,
        color: isSent ? '#7C3AED' : user.color,
        text: pick(MSG_TEMPLATES),
        type,
        sent: isSent,
        time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: date.toLocaleDateString(),
        timestamp: date.getTime(),
        status: isSent ? pick(['sent', 'delivered', 'read']) : null,
        reactions: i % 7 === 0 ? [{ emoji: '👍', count: rand(1, 5) }, { emoji: '❤️', count: rand(1, 3) }] : [],
        replyTo: i % 15 === 0 ? { author: pick(users).name, text: pick(MSG_TEMPLATES).slice(0, 40) } : null,
        pinned: i % 50 === 0
      });
    }
    return messages.sort((a, b) => a.timestamp - b.timestamp);
  }

  function generateChats(users, count = 45) {
    const chats = [];
    for (let i = 0; i < count; i++) {
      const user = users[i % users.length];
      const msgCount = rand(20, 150);
      chats.push({
        id: `chat_${i + 1}`,
        type: i % 5 === 0 ? 'group' : 'private',
        name: i % 5 === 0 ? ROOM_NAMES[i % ROOM_NAMES.length] : user.name,
        initials: i % 5 === 0 ? ROOM_NAMES[i % ROOM_NAMES.length].split(' ').map(w => w[0]).join('').slice(0, 2) : user.initials,
        color: COLORS[i % COLORS.length],
        participants: i % 5 === 0 ? rand(5, 48) : 2,
        lastMessage: pick(MSG_TEMPLATES),
        lastTime: `${rand(0, 23)}:${String(rand(0, 59)).padStart(2, '0')}`,
        unread: rand(0, 15),
        online: user.status === 'online',
        status: user.status,
        messages: generateMessages(msgCount, users, `chat_${i + 1}`)
      });
    }
    return chats;
  }

  function generateRooms(count = 30) {
    const rooms = [];
    for (let i = 0; i < count; i++) {
      rooms.push({
        id: `room_${i + 1}`,
        name: ROOM_NAMES[i % ROOM_NAMES.length],
        type: ROOM_TYPES[i % ROOM_TYPES.length],
        category: pick(['Technology', 'Education', 'Entertainment', 'Business', 'Lifestyle']),
        members: rand(12, 256),
        online: rand(3, 45),
        description: pick(['Collaborate on projects.', 'Share ideas and resources.', 'Connect with like-minded people.']),
        lastActivity: `${rand(1, 60)} min ago`,
        messagesToday: rand(50, 800),
        color: COLORS[i % COLORS.length],
        initials: ROOM_NAMES[i % ROOM_NAMES.length].split(' ').map(w => w[0]).join('').slice(0, 2),
        pinned: i % 4 === 0,
        tags: [pick(['active', 'popular', 'new']), pick(['verified', 'open', 'private'])]
      });
    }
    return rooms;
  }

  function generateNotifications(count = 120) {
    const types = ['message', 'mention', 'invite', 'call', 'reaction', 'file', 'group', 'system'];
    const icons = { message: '💬', mention: '@', invite: '👥', call: '📞', reaction: '👍', file: '📎', group: '🏠', system: '⚙️' };
    const notifs = [];
    for (let i = 0; i < count; i++) {
      const type = types[i % types.length];
      notifs.push({
        id: `notif_${i + 1}`,
        type,
        icon: icons[type],
        title: pick(['New message', 'You were mentioned', 'Group invite', 'Incoming call', 'New reaction', 'File shared', 'Room update', 'System alert']),
        text: pick(MSG_TEMPLATES),
        time: i < 5 ? 'Just now' : i < 20 ? `${rand(1, 59)} min ago` : `${rand(1, 48)} hours ago`,
        read: i > 25,
        color: COLORS[i % COLORS.length]
      });
    }
    return notifs;
  }

  function generateMedia(count = 80) {
    const types = ['image', 'video', 'audio', 'document'];
    const media = [];
    for (let i = 0; i < count; i++) {
      const type = types[i % types.length];
      media.push({
        id: `media_${i + 1}`,
        type,
        name: `${type}_file_${i + 1}.${type === 'image' ? 'png' : type === 'video' ? 'mp4' : type === 'audio' ? 'mp3' : 'pdf'}`,
        size: `${rand(100, 9999)} KB`,
        sharedBy: `${pick(FIRST)} ${pick(LAST)}`,
        date: `2025-0${rand(1, 5)}-${String(rand(1, 28)).padStart(2, '0')}`,
        chat: pick(ROOM_NAMES),
        gradient: rand(1, 6)
      });
    }
    return media;
  }

  function generateStories(count = 24) {
    const stories = [];
    for (let i = 0; i < count; i++) {
      stories.push({
        id: `story_${i + 1}`,
        userId: `user_${i + 1}`,
        name: `${FIRST[i % FIRST.length]} ${LAST[i % LAST.length]}`,
        initials: `${FIRST[i % FIRST.length][0]}${LAST[i % LAST.length][0]}`,
        color: COLORS[i % COLORS.length],
        viewed: i % 3 === 0,
        time: `${rand(1, 12)}h ago`,
        slides: rand(1, 5)
      });
    }
    return stories;
  }

  function generateCalls(count = 35) {
    const calls = [];
    for (let i = 0; i < count; i++) {
      calls.push({
        id: `call_${i + 1}`,
        type: i % 3 === 0 ? 'video' : 'voice',
        direction: i % 2 === 0 ? 'incoming' : 'outgoing',
        contact: `${pick(FIRST)} ${pick(LAST)}`,
        initials: `${pick(FIRST)[0]}${pick(LAST)[0]}`,
        color: COLORS[i % COLORS.length],
        duration: i % 4 === 0 ? 'Missed' : `${rand(1, 45)}:${String(rand(10, 59)).padStart(2, '0')}`,
        time: `${rand(1, 72)} hours ago`,
        participants: rand(2, 8)
      });
    }
    return calls;
  }

  function generateAnalytics() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return {
      messagesSent: 12847,
      activeUsers: 342,
      groupActivity: 89,
      mediaShared: 1243,
      engagement: 78,
      weeklyMessages: days.map(d => ({ day: d, count: rand(800, 2200) })),
      userGrowth: [120, 145, 168, 192, 210, 245, 280, 310, 342],
      roomDistribution: [
        { label: 'Workspace', value: 35 },
        { label: 'Community', value: 28 },
        { label: 'Gaming', value: 18 },
        { label: 'Study', value: 12 },
        { label: 'Social', value: 7 }
      ],
      topRooms: ROOM_NAMES.slice(0, 10).map((name, i) => ({
        name, messages: rand(500, 5000), members: rand(20, 200), growth: rand(-5, 25)
      })),
      hourlyActivity: Array.from({ length: 24 }, (_, h) => ({ hour: h, count: rand(50, 400) }))
    };
  }

  function generateActivityLog(count = 50) {
    const actions = ['joined room', 'shared file', 'started call', 'sent message', 'created poll', 'pinned message', 'updated status'];
    return Array.from({ length: count }, (_, i) => ({
      id: `act_${i}`,
      user: `${pick(FIRST)} ${pick(LAST)}`,
      action: pick(actions),
      target: pick(ROOM_NAMES),
      time: `${rand(1, 120)} min ago`,
      icon: pick(['💬', '📎', '📞', '📌', '📊', '✨'])
    }));
  }

  const users = generateUsers(80);
  const chats = generateChats(users, 45);
  const rooms = generateRooms(30);

  return {
    currentUser: { id: 'current_user', name: 'You', initials: 'YO', color: '#7C3AED', status: 'online', bio: 'Premium chat platform user.' },
    users,
    chats,
    rooms,
    notifications: generateNotifications(120),
    media: generateMedia(80),
    stories: generateStories(24),
    calls: generateCalls(35),
    analytics: generateAnalytics(),
    activityLog: generateActivityLog(50),
    testimonials: [
      { text: 'The smoothest chat experience we have ever used. Our team productivity doubled.', author: 'Product Lead', company: 'Tech Startup' },
      { text: 'Beautiful design and incredibly fast. Perfect for remote collaboration.', author: 'Design Director', company: 'Creative Agency' },
      { text: 'Analytics dashboard gives us insights we never had before.', author: 'Operations Manager', company: 'Enterprise Corp' },
      { text: 'Voice and video quality is outstanding. Replaced three other tools.', author: 'Engineering Lead', company: 'Dev Team' }
    ],
    features: [
      { icon: '💬', title: 'Real-Time Messaging', desc: 'Instant delivery with typing indicators and read receipts.' },
      { icon: '👥', title: 'Group Rooms', desc: 'Organized channels for teams, communities, and projects.' },
      { icon: '📞', title: 'Voice & Video', desc: 'Crystal-clear calls with screen sharing support.' },
      { icon: '🔒', title: 'End-to-End Security', desc: 'Enterprise-grade encryption for all conversations.' },
      { icon: '📊', title: 'Analytics', desc: 'Deep insights into engagement and team activity.' },
      { icon: '🤖', title: 'AI Assistant', desc: 'Smart replies and productivity suggestions built in.' }
    ],
    stats: { users: '2.4M+', messages: '890M+', rooms: '156K+', uptime: '99.9%' },
    searchIndex: []
  };
})();

// Build search index
DemoData.searchIndex = [
  ...DemoData.chats.flatMap(c => c.messages.map(m => ({ ...m, chatName: c.name, chatId: c.id }))),
  ...DemoData.users.map(u => ({ type: 'user', ...u })),
  ...DemoData.rooms.map(r => ({ type: 'room', ...r }))
];

if (typeof module !== 'undefined') module.exports = DemoData;
