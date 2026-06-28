const services = [
  {
    key: 'auth',
    name: 'Authentication Service',
    portKey: 'AUTH_PORT',
    defaultPort: 3001,
    basePath: '/api/v1/auth',
    capabilities: ['email_login', 'oauth_login', 'refresh_tokens', 'rbac', 'session_management']
  },
  {
    key: 'users',
    name: 'User Service',
    portKey: 'USERS_PORT',
    defaultPort: 3002,
    basePath: '/api/v1/users',
    capabilities: ['profiles', 'roles', 'preferences', 'learning_history']
  },
  {
    key: 'courses',
    name: 'Course Service',
    portKey: 'COURSES_PORT',
    defaultPort: 3003,
    basePath: '/api/v1/courses',
    capabilities: ['course_crud', 'publishing', 'search', 'reviews', 'enrollment', 'progress']
  },
  {
    key: 'live',
    name: 'Live Class Service',
    portKey: 'LIVE_PORT',
    defaultPort: 3004,
    basePath: '/api/v1/live',
    capabilities: ['webrtc', 'polls', 'whiteboard', 'recording', 'screen_sharing', 'attendance']
  },
  {
    key: 'video',
    name: 'Video Service',
    portKey: 'VIDEO_PORT',
    defaultPort: 3005,
    basePath: '/api/v1/video',
    capabilities: ['upload', 'hls_streaming', 'transcoding', 'thumbnails', 'subtitles']
  },
  {
    key: 'payment',
    name: 'Payment Service',
    portKey: 'PAYMENT_PORT',
    defaultPort: 3006,
    basePath: '/api/v1/payment',
    capabilities: ['stripe_connect', 'refunds', 'revenue_sharing', 'subscriptions', 'invoices']
  },
  {
    key: 'chat',
    name: 'Chat Service',
    portKey: 'CHAT_PORT',
    defaultPort: 3007,
    basePath: '/api/v1/chat',
    capabilities: ['direct_messages', 'group_messages', 'reactions', 'file_sharing', 'socket_io']
  },
  {
    key: 'notification',
    name: 'Notification Service',
    portKey: 'NOTIFICATION_PORT',
    defaultPort: 3008,
    basePath: '/api/v1/notifications',
    capabilities: ['email', 'templates', 'reminders', 'in_app_notifications']
  },
  {
    key: 'ai',
    name: 'AI Service',
    portKey: 'AI_PORT',
    defaultPort: 3009,
    basePath: '/api/v1/ai',
    capabilities: ['chat', 'quiz_generation', 'summaries', 'flashcards', 'notes', 'questions']
  },
  {
    key: 'recommendation',
    name: 'Recommendation Service',
    portKey: 'RECOMMENDATION_PORT',
    defaultPort: 3010,
    basePath: '/api/v1/recommendation',
    capabilities: ['courses', 'learning_paths', 'teachers', 'similar_content']
  },
  {
    key: 'analytics',
    name: 'Analytics Service',
    portKey: 'ANALYTICS_PORT',
    defaultPort: 3011,
    basePath: '/api/v1/analytics',
    capabilities: ['revenue', 'engagement', 'completion', 'retention', 'teacher_dashboards']
  },
  {
    key: 'certificates',
    name: 'Certificate Service',
    portKey: 'CERTIFICATES_PORT',
    defaultPort: 3012,
    basePath: '/api/v1/certificates',
    capabilities: ['pdf_generation', 'qr_verification', 'downloads']
  },
  {
    key: 'gamification',
    name: 'Gamification Service',
    portKey: 'GAMIFICATION_PORT',
    defaultPort: 3013,
    basePath: '/api/v1/gamification',
    capabilities: ['xp', 'badges', 'streaks', 'leaderboards', 'rewards', 'achievements']
  },
  {
    key: 'playground',
    name: 'Coding Playground Service',
    portKey: 'PLAYGROUND_PORT',
    defaultPort: 3014,
    basePath: '/api/v1/playground',
    capabilities: ['browser_ide', 'multi_language_execution', 'test_cases', 'submissions', 'sharing']
  }
];

function getPort(service) {
  return parseInt(process.env[service.portKey], 10) || service.defaultPort;
}

function getPublicCatalog() {
  return services.map((service) => ({
    ...service,
    port: getPort(service),
    internalUrl: `http://localhost:${getPort(service)}`
  }));
}

module.exports = { services, getPort, getPublicCatalog };
