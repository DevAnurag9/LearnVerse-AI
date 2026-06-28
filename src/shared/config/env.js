require('dotenv').config();
const { services } = require('./services');

const portConfig = services.reduce((acc, service) => {
  acc[service.portKey] = parseInt(process.env[service.portKey], 10) || service.defaultPort;
  return acc;
}, {});

module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  ...portConfig,
  GATEWAY_PORT: parseInt(process.env.GATEWAY_PORT) || 8000,
  CLASS_PORT: parseInt(process.env.CLASS_PORT, 10) || portConfig.COURSES_PORT,
  MEDIA_PORT: parseInt(process.env.MEDIA_PORT, 10) || 3015,
  SIGNALING_PORT: parseInt(process.env.SIGNALING_PORT, 10) || 3016,
  RECORDING_PORT: parseInt(process.env.RECORDING_PORT, 10) || 3017,
  
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/learnverse_ai',
  MONGO_AUTH_URI: process.env.MONGO_AUTH_URI || 'mongodb://localhost:27017/learnverse_auth',
  MONGO_USERS_URI: process.env.MONGO_USERS_URI || 'mongodb://localhost:27017/learnverse_users',
  MONGO_COURSES_URI: process.env.MONGO_COURSES_URI || 'mongodb://localhost:27017/learnverse_courses',
  MONGO_CLASS_URI: process.env.MONGO_CLASS_URI || process.env.MONGO_COURSES_URI || 'mongodb://localhost:27017/learnverse_courses',
  MONGO_LIVE_URI: process.env.MONGO_LIVE_URI || 'mongodb://localhost:27017/learnverse_live',
  MONGO_PAYMENT_URI: process.env.MONGO_PAYMENT_URI || 'mongodb://localhost:27017/learnverse_payment',
  MONGO_VIDEO_URI: process.env.MONGO_VIDEO_URI || 'mongodb://localhost:27017/learnverse_video',
  MONGO_CHAT_URI: process.env.MONGO_CHAT_URI || 'mongodb://localhost:27017/learnverse_chat',
  MONGO_NOTIFICATION_URI: process.env.MONGO_NOTIFICATION_URI || 'mongodb://localhost:27017/learnverse_notification',
  MONGO_AI_URI: process.env.MONGO_AI_URI || 'mongodb://localhost:27017/learnverse_ai_service',
  
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  RABBITMQ_URL: process.env.RABBITMQ_URL || 'amqp://localhost:5672',
  
  MINIO_ENDPOINT: process.env.MINIO_ENDPOINT || 'localhost:9000',
  MINIO_ACCESS_KEY: process.env.MINIO_ACCESS_KEY || 'minioadmin',
  MINIO_SECRET_KEY: process.env.MINIO_SECRET_KEY || 'minioadmin',
  MINIO_BUCKET: process.env.MINIO_BUCKET || 'learnverse-videos',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || '',
  
  JWT_SECRET: process.env.JWT_SECRET || 'default-secret-change-me',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'default-refresh-secret-change-me',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d'
};
