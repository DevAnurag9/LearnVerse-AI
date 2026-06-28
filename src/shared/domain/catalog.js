const collections = {
  users: ['email', 'name', 'role', 'oauthProviders', 'preferences', 'verifiedAt'],
  courses: ['title', 'slug', 'educatorId', 'category', 'price', 'status', 'rating'],
  lectures: ['courseId', 'title', 'scheduledAt', 'durationMinutes', 'attendance'],
  videos: ['courseId', 'lectureId', 'hlsUrl', 'transcodeStatus', 'subtitles'],
  payments: ['studentId', 'courseId', 'amount', 'currency', 'status'],
  transactions: ['paymentId', 'stripeChargeId', 'refundStatus', 'revenueSplit'],
  messages: ['roomId', 'senderId', 'body', 'attachments', 'reactions'],
  notifications: ['userId', 'type', 'payload', 'readAt'],
  certificates: ['studentId', 'courseId', 'certificateNumber', 'qrVerificationUrl'],
  achievements: ['code', 'title', 'xp', 'criteria'],
  badges: ['code', 'name', 'icon', 'rarity'],
  leaderboards: ['scope', 'period', 'entries'],
  rewards: ['code', 'name', 'cost', 'inventory'],
  submissions: ['studentId', 'problemId', 'language', 'sourceHash', 'status', 'score']
};

const indexes = {
  users: ['email:unique', 'role'],
  courses: ['slug:unique', 'educatorId', 'category', 'status', 'title:text'],
  lectures: ['courseId', 'scheduledAt'],
  videos: ['courseId', 'lectureId', 'transcodeStatus'],
  payments: ['studentId', 'courseId', 'status'],
  messages: ['roomId:createdAt', 'senderId'],
  certificates: ['certificateNumber:unique', 'studentId:courseId'],
  submissions: ['studentId:problemId', 'language', 'status'],
  leaderboards: ['scope:period']
};

module.exports = { collections, indexes };
