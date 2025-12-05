import { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { forumService } from '../services/forumService';
// Inline ForumCard used as a lightweight fallback so the module import isn't required.
// Replace this with a separate component file at ../components/forums/ForumCard when available.

import { SearchBar } from '../components/common/SearchBar';
import { CategoryFilter } from '../components/announcements/CategoryFilter';
import { useAuthStore } from '../store/authStore';
import type { Forum } from '../types';


export const Forums = () => {

    const ForumCard = ({ forum }: { forum: Forum }) => {
  return (
    <Box sx={{ border: '1px solid', borderColor: 'divider', p: 2, borderRadius: 1 }}>
      <Typography variant="h6" fontWeight={600}>
        {forum.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {forum.content}
      </Typography>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
        <Typography variant="caption" color="text.secondary">
          {forum.author?.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          • {forum.replies} replies
        </Typography>
        <Typography variant="caption" color="text.secondary">
          • {forum.views} views
        </Typography>
      </Stack>
    </Box>
  );
};
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newForum, setNewForum] = useState({ title: '', content: '', tags: '' });

  const { data: forums = [], isLoading } = useQuery<Forum[], Error>({
    queryKey: ['forums'],
    queryFn: () => forumService.getAllForums(),
  });

  const createMutation = useMutation({
    mutationFn: forumService.createForum,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forums'] });
      setIsDialogOpen(false);
      setNewForum({ title: '', content: '', tags: '' });
    },
  });

  const handleCreateForum = () => {
    if (!user) return;

    const forumData: Partial<Forum> = {
      title: newForum.title,
      content: newForum.content,
      author: {
        id: user.id,
        name: user.name,
        avatar: user.avatar,
      },
      category: 'General',
      campus: user.campus,
      createdAt: new Date().toISOString(),
      replies: 0,
      views: 0,
      tags: newForum.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
    };

    createMutation.mutate(forumData);
  };

  const filteredForums = forums.filter((forum: Forum) => {
    const matchesSearch =
      forum.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      forum.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(forum.category);

    return matchesSearch && matchesCategory;
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
          <Box>
            <Typography variant="h3" fontWeight={700} gutterBottom>
              Community Forums
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Discuss, share, and connect with your campus community
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setIsDialogOpen(true)}
            disabled={!user}
          >
            New Discussion
          </Button>
        </Stack>

        {/* Search and Filters */}
        <Stack spacing={3}>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search discussions..."
          />
          <CategoryFilter selected={selectedCategories} onChange={setSelectedCategories} />
        </Stack>
      </Box>

      {/* Forums List */}
      <Stack spacing={2}>
        {isLoading ? (
          <Typography>Loading...</Typography>
        ) : filteredForums.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No discussions found
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
              Be the first to start a conversation!
            </Typography>
          </Box>
        ) : (
          filteredForums.map((forum: Forum) => <ForumCard key={forum.id} forum={forum} />)
        )}
      </Stack>

      {/* Create Forum Dialog */}
      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Start a New Discussion</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Title"
              value={newForum.title}
              onChange={(e) => setNewForum({ ...newForum, title: e.target.value })}
              placeholder="What's your discussion about?"
            />
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Content"
              value={newForum.content}
              onChange={(e) => setNewForum({ ...newForum, content: e.target.value })}
              placeholder="Share your thoughts..."
            />
            <TextField
              fullWidth
              label="Tags"
              value={newForum.tags}
              onChange={(e) => setNewForum({ ...newForum, tags: e.target.value })}
              placeholder="study-tips, help-wanted (comma separated)"
              helperText="Add relevant tags to help others find your discussion"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleCreateForum}
            disabled={!newForum.title || !newForum.content}
          >
            Post Discussion
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};