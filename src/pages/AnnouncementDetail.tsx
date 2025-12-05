import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Container,
  Paper,
  Typography,
  Box,
  Chip,
  Avatar,
  Stack,
  Button,
  IconButton,
  Divider,
  CircularProgress,
} from '@mui/material';
import {
  ArrowBack,
  ThumbUp,
  PriorityHigh,
  Share,
  Bookmark,
  VolumeUp,
  VolumeOff,
} from '@mui/icons-material';
import { announcementService } from '../services/announcementService';
import { formatFullDate } from '../utils/dateFormatter';
import { CATEGORIES } from '../utils/constants';
import { useState, useEffect } from 'react';
import { ttsService } from '../services/ttsService';
import ReactMarkdown from 'react-markdown';

export const AnnouncementDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isSpeaking, setIsSpeaking] = useState(false);

  const { data: announcement, isLoading } = useQuery({
    queryKey: ['announcement', id],
    queryFn: () => announcementService.getById(id!),
    enabled: !!id,
  });

  useEffect(() => {
    if (announcement) {
      announcementService.incrementViews(announcement.id, announcement.views);
    }
  }, [announcement]);

  const handleTTS = () => {
    if (!announcement) return;

    if (isSpeaking) {
      ttsService.stop();
      setIsSpeaking(false);
    } else {
      const textToSpeak = `${announcement.title}. ${announcement.content.replace(/<[^>]*>/g, '')}`;
      ttsService.speak(textToSpeak);
      setIsSpeaking(true);

      setTimeout(() => {
        setIsSpeaking(false);
      }, textToSpeak.length * 50);
    }
  };

  const handleShare = async () => {
    if (navigator.share && announcement) {
      try {
        await navigator.share({
          title: announcement.title,
          text: announcement.summary,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  if (isLoading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!announcement) {
    return (
      <Container sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" color="text.secondary">
          Announcement not found
        </Typography>
        <Button onClick={() => navigate('/home')} sx={{ mt: 2 }}>
          Go Back Home
        </Button>
      </Container>
    );
  }

  const category = CATEGORIES.find((c) => c.value === announcement.category);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/home')} sx={{ mb: 3 }}>
        Back to Announcements
      </Button>

      <Paper elevation={3} sx={{ p: 4 }}>
        {/* Header */}
        <Stack direction="row" spacing={1} alignItems="center" mb={3}>
          <Chip
            label={announcement.category}
            sx={{ bgcolor: category?.color, color: 'white', fontWeight: 600 }}
          />
          {announcement.isUrgent && (
            <Chip icon={<PriorityHigh />} label="Urgent" color="error" />
          )}
          {announcement.isPinned && (
            <Chip label="Pinned" sx={{ bgcolor: 'warning.main', color: 'white' }} />
          )}
        </Stack>

        {/* Title */}
        <Typography variant="h4" fontWeight={700} gutterBottom>
          {announcement.title}
        </Typography>

        {/* Author Info */}
        <Stack direction="row" spacing={2} alignItems="center" mb={3}>
          <Avatar src={announcement.author.avatar} sx={{ width: 48, height: 48 }} />
          <Box>
            <Typography variant="subtitle1" fontWeight={600}>
              {announcement.author.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {announcement.author.role} • {formatFullDate(announcement.createdAt)}
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Content */}
        <Box sx={{ mb: 4 }}>
          <ReactMarkdown>{announcement.content}</ReactMarkdown>
        </Box>

        {/* Tags */}
        {announcement.tags.length > 0 && (
          <Stack direction="row" spacing={1} mb={3} flexWrap="wrap" gap={1}>
            {announcement.tags.map((tag) => (
              <Chip key={tag} label={`#${tag}`} variant="outlined" />
            ))}
          </Stack>
        )}

        {/* Attachments */}
        {announcement.attachments.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Attachments:
            </Typography>
            {announcement.attachments.map((attachment) => (
              <Button key={attachment.name} variant="outlined" sx={{ mr: 1 }}>
                {attachment.name}
              </Button>
            ))}
          </Box>
        )}

        <Divider sx={{ my: 3 }} />

        {/* Actions */}
        <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
          <Stack direction="row" spacing={2}>
            <Button
              startIcon={<ThumbUp />}
              variant="outlined"
              onClick={() =>
                announcementService.addReaction(
                  announcement.id,
                  'helpful',
                  announcement.reactions.helpful
                )
              }
            >
              Helpful ({announcement.reactions.helpful})
            </Button>
            <Button
              startIcon={<PriorityHigh />}
              variant="outlined"
              onClick={() =>
                announcementService.addReaction(
                  announcement.id,
                  'important',
                  announcement.reactions.important
                )
              }
            >
              Important ({announcement.reactions.important})
            </Button>
          </Stack>

          <Stack direction="row" spacing={1}>
            <IconButton onClick={handleTTS} color={isSpeaking ? 'primary' : 'default'}>
              {isSpeaking ? <VolumeOff /> : <VolumeUp />}
            </IconButton>
            <IconButton onClick={handleShare}>
              <Share />
            </IconButton>
            <IconButton>
              <Bookmark />
            </IconButton>
          </Stack>
        </Stack>

        {/* Stats */}
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            {announcement.views} views
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};