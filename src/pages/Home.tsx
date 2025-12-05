import { useState, useEffect } from 'react';
import { Container, Box, Stack, Typography, Fab } from '@mui/material';
import { KeyboardArrowUp } from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { announcementService } from '../services/announcementService';
import { SearchBar } from '../components/common/SearchBar';
import { CategoryFilter } from '../components/announcements/CategoryFilter';
import { CampusSelector } from '../components/common/CampusSelector';
import { AnnouncementFeed } from '../components/announcements/AnnouncementFeed';
import { useAppStore } from '../store/appStore';
import type { Announcement } from '../types';

export const Home = () => {
  const { selectedCampus } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { data: announcements = [], isLoading, refetch } = useQuery({
    queryKey: ['announcements', selectedCampus],
    queryFn: () => announcementService.getAll(),
    refetchInterval: 30000, // Auto-refresh every 30 seconds
  });

  // Filter announcements
  const filteredAnnouncements = announcements.filter((announcement: Announcement) => {
    const matchesSearch =
      announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(announcement.category);

    const matchesCampus =
      selectedCampus === 'all' ||
      announcement.campus === selectedCampus ||
      announcement.campus === 'all';

    return matchesSearch && matchesCategory && matchesCampus;
  });

  // Sort: pinned first, then by date
  const sortedAnnouncements = [...filteredAnnouncements].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const handleReaction = async (id: string, type: 'helpful' | 'important') => {
    const announcement = announcements.find((a: Announcement) => a.id === id);
    if (announcement) {
      await announcementService.addReaction(id, type, announcement.reactions[type]);
      refetch();
    }
  };

  // Scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          Campus Announcements
        </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Stay updated with the latest news and events
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time updates • Multi-campus support • AI-powered search
        </Typography>
      </Box>

      {/* Search and Filters */}
      <Stack spacing={3} sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </Box>

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          alignItems={{ xs: 'stretch', md: 'center' }}
          justifyContent="space-between"
        >
          <CategoryFilter selected={selectedCategories} onChange={setSelectedCategories} />
          <CampusSelector
            value={selectedCampus}
            onChange={(value) => useAppStore.getState().setSelectedCampus(value)}
          />
        </Stack>
      </Stack>

      {/* Results Info */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Showing {sortedAnnouncements.length} of {announcements.length} announcements
        </Typography>
      </Box>

      {/* Announcements Feed */}
      <AnnouncementFeed
        announcements={sortedAnnouncements}
        isLoading={isLoading}
        onReaction={handleReaction}
      />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Fab
          color="primary"
          size="medium"
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
          }}
        >
          <KeyboardArrowUp />
        </Fab>
      )}
    </Container>
  );
};