import { Container } from '@mui/material';
import { AnnouncementForm } from '../components/admin/AnnouncementForm';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { announcementService } from '../services/announcementService';
import type { Announcement } from '../types';

export const CreateAnnouncement = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: Partial<Announcement>) => announcementService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] });
    },
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <AnnouncementForm onSubmit={async (data) => { await createMutation.mutateAsync(data); }} />
    </Container>
  );
};
