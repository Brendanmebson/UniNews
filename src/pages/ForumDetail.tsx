import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Avatar,
  Stack,
  TextField,
  IconButton,
} from '@mui/material';
import { ArrowBack, Send, ThumbUp } from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { forumService } from '../services/forumService';
import { formatRelativeTime } from '../utils/dateFormatter';
import { useAuthStore } from '../store/authStore';
import type { ForumReply } from '../types';

export const ForumDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [replyContent, setReplyContent] = useState('');

  const { data: forum } = useQuery({
    queryKey: ['forum', id],
    queryFn: () => forumService.getForumById(id!),
    enabled: !!id,
  });

  const { data: replies = [] } = useQuery({
    queryKey: ['forumReplies', id],
    queryFn: () => forumService.getReplies(id!),
    enabled: !!id,
  });

  const replyMutation = useMutation({
    mutationFn: forumService.createReply,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forumReplies', id] });
      setReplyContent('');
    },
  });

  const handleReply = () => {
    if (!user || !replyContent.trim()) return;

    const reply: Partial<ForumReply> = {
      forumId: id!,
      content: replyContent,
      author: {
        id: user.id,
        name: user.name,
        avatar: user.avatar,
      },
      createdAt: new Date().toISOString(),
      likes: 0,
    };

    replyMutation.mutate(reply);
  };

  if (!forum) return null;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/forums')} sx={{ mb: 3 }}>
        Back to Forums
      </Button>

      {/* Original Post */}
      <Paper elevation={3} sx={{ p: 4, mb: 3 }}>
        <Stack direction="row" spacing={2} mb={3}>
          <Avatar src={forum.author.avatar} sx={{ width: 56, height: 56 }} />
          <Box>
            <Typography variant="h5" fontWeight={700}>
              {forum.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              by {forum.author.name} • {formatRelativeTime(forum.createdAt)}
            </Typography>
          </Box>
        </Stack>

        <Typography variant="body1" paragraph>
          {forum.content}
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
          {forum.tags.map((tag) => (
            <Typography key={tag} variant="caption" color="primary">
              #{tag}
            </Typography>
          ))}
        </Stack>
      </Paper>

      {/* Replies */}
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Replies ({replies.length})
      </Typography>

      <Stack spacing={2} mb={3}>
        {replies.map((reply: ForumReply) => (
          <Paper key={reply.id} sx={{ p: 3 }}>
            <Stack direction="row" spacing={2}>
              <Avatar src={reply.author.avatar} />
              <Box sx={{ flexGrow: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {reply.author.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatRelativeTime(reply.createdAt)}
                    </Typography>
                  </Box>
                  <IconButton size="small">
                    <ThumbUp fontSize="small" />
                    <Typography variant="caption" ml={0.5}>
                      {reply.likes}
                    </Typography>
                  </IconButton>
                </Stack>
                <Typography variant="body2" mt={1}>
                  {reply.content}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        ))}
      </Stack>

      {/* Reply Form */}
      {user ? (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Add a Reply
          </Typography>
          <Stack direction="row" spacing={2}>
            <Avatar src={user.avatar} />
            <TextField
              fullWidth
              multiline
              rows={3}
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Share your thoughts..."
              variant="outlined"
            />
          </Stack>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button
              variant="contained"
              startIcon={<Send />}
              onClick={handleReply}
              disabled={!replyContent.trim()}
            >
              Post Reply
            </Button>
          </Box>
        </Paper>
      ) : (
        <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Please log in to reply to this discussion
          </Typography>
          <Button variant="contained" onClick={() => navigate('/login')}>
            Log In
          </Button>
        </Paper>
      )}
    </Container>
  );
};