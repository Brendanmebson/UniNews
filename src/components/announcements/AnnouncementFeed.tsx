import { Box, CircularProgress, Typography, Button } from '@mui/material';
import { Announcement } from '../../types';
import { AnnouncementCard } from './AnnouncementCard';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface AnnouncementFeedProps {
  announcements: Announcement[];
  isLoading?: boolean;
  onReaction?: (id: string, type: 'helpful' | 'important') => void;
}

export const AnnouncementFeed = ({
  announcements,
  isLoading,
  onReaction,
}: AnnouncementFeedProps) => {
  const [displayCount, setDisplayCount] = useState(6);

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + 6);
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (announcements.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          No announcements found
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={1}>
          Try adjusting your filters or check back later
        </Typography>
      </Box>
    );
  }

  const displayedAnnouncements = announcements.slice(0, displayCount);
  const hasMore = displayCount < announcements.length;

  return (
    <Box>
      {/* Responsive CSS Grid */}
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr 1fr',
            lg: '1fr 1fr 1fr',
          },
        }}
      >
        <AnimatePresence>
          {displayedAnnouncements.map((announcement) => (
            <motion.div
              key={announcement.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <AnnouncementCard
                announcement={announcement}
                onReaction={(type) => onReaction?.(announcement.id, type)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </Box>

      {hasMore && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Button variant="outlined" size="large" onClick={handleLoadMore}>
            Load More ({announcements.length - displayCount} remaining)
          </Button>
        </Box>
      )}
    </Box>
  );
};
