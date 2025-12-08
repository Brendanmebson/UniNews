import { Container, CircularProgress, Box } from '@mui/material';
import { useParams } from 'react-router-dom';
import { AnnouncementForm } from '../components/admin/AnnouncementForm';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { announcementService } from '../services/announcementService';
import type { Announcement } from '../types';

export const EditAnnouncement = () => {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const { data: announcement, isLoading } = useQuery({
    queryKey: ['announcement', id],
    queryFn: () => announcementService.getById(id!),
    enabled: !!id,
  });

  const updateMutation = useMutation({
    mutationFn: (data: Partial<Announcement>) => announcementService.update(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
      queryClient.invalidateQueries({ queryKey: ['announcement', id] });
    },
  });

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <AnnouncementForm
        initialData={announcement!}
        onSubmit={async (data: Partial<Announcement>) => {
          await updateMutation.mutateAsync(data);
        }}
        isEdit
      />
    </Container>
  );
};
