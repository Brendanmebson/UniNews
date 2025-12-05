import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Box,
  Avatar,
  IconButton,
  Tooltip,
  Stack,
} from '@mui/material';
import {
  ThumbUp,
  PriorityHigh,
  Visibility,
  VolumeUp,
  VolumeOff,
  Share,
  Bookmark,
  BookmarkBorder,
} from '@mui/icons-material';
import { Announcement } from '../../types';
import { formatRelativeTime } from '../../utils/dateFormatter';
import { CATEGORIES } from '../../utils/constants';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ttsService } from '../../services/ttsService';

interface AnnouncementCardProps {
  announcement: Announcement;
  onReaction?: (type: 'helpful' | 'important') => void;
}

export const AnnouncementCard = ({ announcement, onReaction }: AnnouncementCardProps) => {
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const category = CATEGORIES.find((c) => c.value === announcement.category);

  const handleTTS = () => {
    if (isSpeaking) {
      ttsService.stop();
      setIsSpeaking(false);
    } else {
      const textToSpeak = `${announcement.title}. ${announcement.content}`;
      ttsService.speak(textToSpeak);
      setIsSpeaking(true);

      setTimeout(() => {
        setIsSpeaking(false);
      }, textToSpeak.length * 50);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: announcement.title,
          text: announcement.summary,
          url: window.location.origin + `/announcements/${announcement.id}`,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          border: announcement.isUrgent ? '2px solid #f44336' : 'none',
          '&:hover': {
            transform: { md: 'translateY(-4px)' }, // hover lift only on desktop
            boxShadow: 6,
          },
          p: { xs: 1, sm: 1.5 }, // tighter padding on mobile
        }}
        onClick={() => navigate(`/announcements/${announcement.id}`)}
      >
        {/* PINNED / URGENT */}
        {announcement.isPinned && (
          <Box
            sx={{
              position: 'absolute',
              top: { xs: 6, sm: 8 },
              right: { xs: 6, sm: 8 },
              bgcolor: 'warning.main',
              color: 'white',
              px: 1,
              py: 0.3,
              borderRadius: 1,
              fontSize: { xs: 10, sm: 12 },
              fontWeight: 600,
              zIndex: 2,
            }}
          >
            PINNED
          </Box>
        )}

        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
          
          {/* CATEGORY & URGENT */}
          <Stack direction="row" spacing={1} alignItems="center" mb={1}>
            <Chip
              label={announcement.category}
              size="small"
              sx={{
                bgcolor: category?.color,
                color: 'white',
                fontWeight: 600,
                fontSize: { xs: 10, sm: 12 },
              }}
            />
            {announcement.isUrgent && (
              <Chip
                icon={<PriorityHigh sx={{ fontSize: 14 }} />}
                label="Urgent"
                size="small"
                color="error"
                sx={{ fontSize: { xs: 10, sm: 12 } }}
              />
            )}
          </Stack>

          {/* TITLE */}
          <Typography
            variant="h6"
            gutterBottom
            fontWeight={700}
            sx={{
              fontSize: { xs: '1rem', sm: '1.1rem' },
              lineHeight: 1.3,
            }}
          >
            {announcement.title}
          </Typography>

          {/* SUMMARY */}
          <Typography
            variant="body2"
            color="text.secondary"
            paragraph
            sx={{
              fontSize: { xs: '0.82rem', sm: '0.9rem' },
            }}
          >
            {announcement.summary}
          </Typography>

          {/* AUTHOR SECTION */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 1,
              mt: 2,
            }}
          >
            <Avatar src={announcement.author.avatar} sx={{ width: 32, height: 32 }} />
            <Box>
              <Typography variant="body2" fontWeight={600}>
                {announcement.author.name}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontSize: { xs: '0.72rem', sm: '0.75rem' } }}
              >
                {announcement.author.role} • {formatRelativeTime(announcement.createdAt)}
              </Typography>
            </Box>
          </Box>

          {/* TAGS */}
          {announcement.tags.length > 0 && (
            <Stack
              direction="row"
              spacing={0.5}
              mt={2}
              flexWrap="wrap"
              gap={0.5}
            >
              {announcement.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={`#${tag}`}
                  size="small"
                  variant="outlined"
                  sx={{
                    fontSize: { xs: 10, sm: 12 },
                    height: { xs: 22, sm: 26 },
                  }}
                />
              ))}
            </Stack>
          )}
        </CardContent>

        {/* ACTIONS */}
        <CardActions
          sx={{
            justifyContent: 'space-between',
            px: { xs: 1, sm: 2 },
            pb: { xs: 1, sm: 2 },
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: { xs: 1, sm: 0 },
          }}
        >
          {/* LEFT REACTIONS */}
          <Box
            sx={{
              display: 'flex',
              gap: { xs: 0.5, sm: 1 },
              flexWrap: 'wrap',
            }}
          >
            <Tooltip title="Helpful">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onReaction?.('helpful');
                }}
              >
                <ThumbUp fontSize="small" />
                <Typography variant="caption" ml={0.3}>
                  {announcement.reactions.helpful}
                </Typography>
              </IconButton>
            </Tooltip>

            <Tooltip title="Important">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onReaction?.('important');
                }}
              >
                <PriorityHigh fontSize="small" />
                <Typography variant="caption" ml={0.3}>
                  {announcement.reactions.important}
                </Typography>
              </IconButton>
            </Tooltip>

            <Box sx={{ display: 'flex', alignItems: 'center', ml: 0.5 }}>
              <Visibility
                fontSize="small"
                sx={{ mr: 0.5, color: 'text.secondary' }}
              />
              <Typography variant="caption" color="text.secondary">
                {announcement.views}
              </Typography>
            </Box>
          </Box>

          {/* RIGHT BUTTONS */}
          <Box sx={{ display: 'flex', gap: 0.2 }}>
            <Tooltip title={isSpeaking ? 'Stop reading' : 'Read aloud'}>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTTS();
                }}
                color={isSpeaking ? 'primary' : 'default'}
              >
                {isSpeaking ? <VolumeOff fontSize="small" /> : <VolumeUp fontSize="small" />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Share">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare();
                }}
              >
                <Share fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsBookmarked(!isBookmarked);
                }}
              >
                {isBookmarked ? (
                  <Bookmark fontSize="small" color="primary" />
                ) : (
                  <BookmarkBorder fontSize="small" />
                )}
              </IconButton>
            </Tooltip>
          </Box>
        </CardActions>
      </Card>
    </motion.div>
  );
};
