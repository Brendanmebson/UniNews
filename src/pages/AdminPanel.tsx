import { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Card,
  CardContent,
} from '@mui/material';
import { Add, Edit, Delete, Visibility, TrendingUp, Event, School, Warning } from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { announcementService } from '../services/announcementService';
import { Announcement } from '../types';
import { formatRelativeTime } from '../utils/dateFormatter';
import { CATEGORIES } from '../utils/constants';

export const AdminPanel = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data: announcements = [] } = useQuery<Announcement[], Error>({
    queryKey: ['announcements'],
    queryFn: () => announcementService.getAll(),
  });

  const deleteMutation = useMutation({
    mutationFn: announcementService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      setDeleteDialogOpen(false);
      setSelectedId(null);
    },
  });

  const handleDelete = () => {
    if (selectedId) deleteMutation.mutate(selectedId);
  };

  const stats = {
    total: announcements.length,
    urgent: announcements.filter((a: Announcement) => a.isUrgent).length,
    events: announcements.filter((a: Announcement) => a.category === 'Events').length,
    totalViews: announcements.reduce((sum: number, a: Announcement) => sum + (a.views ?? 0), 0),
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}
        sx={{ flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 2, sm: 0 } }}
      >
        <Box textAlign={{ xs: 'center', sm: 'left' }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Admin Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage announcements & monitor engagement
          </Typography>
        </Box>

        <Button
          variant="contained"
          size="large"
          startIcon={<Add />}
          onClick={() => navigate('/admin/create')}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          New Announcement
        </Button>
      </Stack>

      {/* STATS — FLEX Responsive */}
      <Stack
        spacing={2}
        direction={{ xs: 'column', md: 'row' }}
        mb={4}
      >
        {/* Card 1 */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h4" fontWeight={700}>{stats.total}</Typography>
                <Typography variant="body2" color="text.secondary">Total Announcements</Typography>
              </Box>
              <School color="primary" sx={{ fontSize: 40, opacity: 0.4 }} />
            </Stack>
          </CardContent>
        </Card>

        {/* Card 2 */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h4" fontWeight={700} color="error.main">{stats.urgent}</Typography>
                <Typography variant="body2" color="text.secondary">Urgent Alerts</Typography>
              </Box>
              <Warning color="error" sx={{ fontSize: 40, opacity: 0.4 }} />
            </Stack>
          </CardContent>
        </Card>

        {/* Card 3 */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h4" fontWeight={700} color="success.main">{stats.events}</Typography>
                <Typography variant="body2" color="text.secondary">Active Events</Typography>
              </Box>
              <Event color="success" sx={{ fontSize: 40, opacity: 0.4 }} />
            </Stack>
          </CardContent>
        </Card>

        {/* Card 4 */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h4" fontWeight={700} color="info.main">
                  {Number(stats.totalViews).toLocaleString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">Total Views</Typography>
              </Box>
              <TrendingUp color="info" sx={{ fontSize: 40, opacity: 0.4 }} />
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      {/* TABLE — Mobile Friendly (Scroll) */}
      <Paper elevation={3}>
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table sx={{ minWidth: 900 }}>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Campus</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Views</TableCell>
                <TableCell align="center">Reactions</TableCell>
                <TableCell>Created</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {announcements.map((a: Announcement) => {
                const category = CATEGORIES.find((c) => c.value === a.category);
                return (
                  <TableRow key={a.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>{a.title}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        by {a.author.name}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip label={a.category} size="small" sx={{ bgcolor: category?.color ?? 'grey.500', color: 'white' }} />
                    </TableCell>

                    <TableCell>
                      <Chip label={a.campus} size="small" variant="outlined" />
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={0.5}>
                        {a.isPinned && <Chip label="Pinned" size="small" color="warning" />}
                        {a.isUrgent && <Chip label="Urgent" size="small" color="error" />}
                      </Stack>
                    </TableCell>

                    <TableCell align="center">{a.views ?? 0}</TableCell>

                    <TableCell align="center">
                      {(a.reactions?.helpful ?? 0) + (a.reactions?.important ?? 0)}
                    </TableCell>

                    <TableCell>
                      <Typography variant="caption">
                        {formatRelativeTime(a.createdAt)}
                      </Typography>
                    </TableCell>

                    <TableCell align="right">
                      <Stack direction="row" spacing={1}>
                        <IconButton size="small" onClick={() => navigate(`/announcements/${a.id}`)}>
                          <Visibility fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={() => navigate(`/admin/edit/${a.id}`)}>
                          <Edit fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => {
                            setSelectedId(a.id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Delete Confirmation */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};
