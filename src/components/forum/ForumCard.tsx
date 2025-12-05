import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Chip,
  Stack,
} from '@mui/material';
import type { Forum as ForumType } from '../../types';
import { ChatBubbleOutline, Visibility } from '@mui/icons-material';
import { formatRelativeTime } from '../../utils/dateFormatter';
import { useNavigate } from 'react-router-dom';

interface ForumCardProps {
  forum: ForumType;
}

export const ForumCard = ({ forum }: ForumCardProps) => {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 4,
        },
      }}
      onClick={() => navigate(`/forums/${forum.id}`)}
    >
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <Avatar src={forum.author.avatar} />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              {forum.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              {forum.content}
            </Typography>

            <Stack direction="row" spacing={1} mt={2} flexWrap="wrap" gap={1}>
              {forum.tags.map((tag) => (
                <Chip key={tag} label={`#${tag}`} size="small" variant="outlined" />
              ))}
            </Stack>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
              <Typography variant="caption" color="text.secondary">
                by {forum.author.name} • {formatRelativeTime(forum.createdAt)}
              </Typography>
                       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}>
            <ChatBubbleOutline fontSize="small" sx={{ color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {forum.replies}
            </Typography>
            <Visibility fontSize="small" sx={{ color: 'text.secondary', ml: 1 }} />
            <Typography variant="caption" color="text.secondary">
              {forum.views}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Stack>
  </CardContent>
</Card>
);
};