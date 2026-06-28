const uploadService = require('../services/upload.service');
const { logger } = require('../../../shared/utils/logger');

class VideoController {
  async uploadVideo(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }
      
      const video = await uploadService.uploadVideo(
        req.user.userId,
        req.file,
        req.body
      );
      
      res.status(201).json(video);
    } catch (error) {
      logger.error('Upload error:', error);
      res.status(400).json({ error: error.message });
    }
  }
  
  async getVideo(req, res) {
    try {
      const video = await uploadService.getVideo(req.params.id);
      if (!video) {
        return res.status(404).json({ error: 'Video not found' });
      }
      res.json(video);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  
  async getMyVideos(req, res) {
    try {
      const videos = await uploadService.getEducatorVideos(req.user.userId);
      res.json(videos);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  
  async deleteVideo(req, res) {
    try {
      await uploadService.deleteVideo(req.params.id, req.user.userId);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  
  async getStreamUrl(req, res) {
    try {
      const video = await uploadService.getVideo(req.params.id);
      if (!video || !video.hlsUrl) {
        return res.status(404).json({ error: 'Stream rendition not available' });
      }
      return res.json({ url: video.hlsUrl });
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
  
  async getManifest(req, res) {
    try {
      res.set('Content-Type', 'application/vnd.apple.mpegurl');
      res.send('#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-STREAM-INF:BANDWIDTH=800000\nstream.m3u8');
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  
  async getSegment(req, res) {
    try {
      res.status(404).json({ error: 'Segment delivery is handled by object storage CDN' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  
  async getThumbnail(req, res) {
    try {
      const video = await uploadService.getVideo(req.params.id);
      if (!video || !video.thumbnailUrl) {
        return res.status(404).json({ error: 'Thumbnail not available' });
      }
      return res.redirect(video.thumbnailUrl);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new VideoController();
