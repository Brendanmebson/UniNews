import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Switch,
  FormControlLabel,
  Chip,
  Paper,
  Typography,
} from '@mui/material';
import { Save, Cancel } from '@mui/icons-material';
import { CATEGORIES, PRIORITIES } from '../../utils/constants';
import type { Announcement } from '../../types';
import { useNavigate } from 'react-router-dom';
import { summarizeText } from '../../utils/textSummarizer';

interface AnnouncementFormProps {
  initialData?: Partial<Announcement>;
  onSubmit: (data: Partial<Announcement>) => Promise<void>;
  isEdit?: boolean;
}

export const AnnouncementForm = ({
  initialData,
  onSubmit,
  isEdit,
}: AnnouncementFormProps) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<Partial<Announcement>>({
    title: initialData?.title || '',
    content: initialData?.content || '',
    summary: initialData?.summary || '',
    category: initialData?.category || 'General',
    priority: initialData?.priority || 'medium',
    campus: initialData?.campus || 'main',
    tags: initialData?.tags || [],
    isUrgent: initialData?.isUrgent || false,
    isPinned: initialData?.isPinned || false,
  });

  const [tagInput, setTagInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Auto-generate summary when content changes
    if (field === 'content' && value) {
      const autoSummary = summarizeText(value);
      setFormData((prev) => ({ ...prev, summary: autoSummary }));
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...(prev.tags || []), tagInput.trim()],
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags?.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const submitData = {
        ...formData,
        author: initialData?.author || {
          name: 'Admin User',
          role: 'Administrator',
          avatar: 'https://i.pravatar.cc/150?img=10',
        },
        createdAt: initialData?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        views: initialData?.views || 0,
        reactions: initialData?.reactions || { helpful: 0, important: 0 },
        attachments: initialData?.attachments || [],
      };

      await onSubmit(submitData);
      navigate('/admin');
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {isEdit ? 'Edit Announcement' : 'Create New Announcement'}
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
        <Stack spacing={3}>
          
          {/* Title */}
          <TextField
            fullWidth
            label="Title"
            required
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Enter announcement title..."
          />

          {/* Content (Textarea instead of ReactQuill) */}
          <TextField
            fullWidth
            multiline
            required
            rows={10}
            label="Content"
            value={formData.content}
            onChange={(e) => handleChange('content', e.target.value)}
            placeholder="Write announcement content..."
          />

          {/* Summary */}
          <TextField
            fullWidth
            label="Summary"
            required
            multiline
            rows={2}
            value={formData.summary}
            onChange={(e) => handleChange('summary', e.target.value)}
            placeholder="Auto-generated summary (you can edit)"
            helperText="Brief summary for preview cards"
          />

          {/* Category / Priority / Campus */}
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <FormControl fullWidth required>
              <InputLabel>Category</InputLabel>
              <Select
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                label="Category"
              >
                {CATEGORIES.map((cat) => (
                  <MenuItem key={cat.value} value={cat.value}>
                    <Chip
                      label={cat.label}
                      size="small"
                      sx={{ bgcolor: cat.color, color: 'white' }}
                    />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth required>
              <InputLabel>Priority</InputLabel>
              <Select
                value={formData.priority}
                onChange={(e) => handleChange('priority', e.target.value)}
                label="Priority"
              >
                {PRIORITIES.map((priority) => (
                  <MenuItem key={priority.value} value={priority.value}>
                    {priority.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth required>
              <InputLabel>Campus</InputLabel>
              <Select
                value={formData.campus}
                onChange={(e) => handleChange('campus', e.target.value)}
                label="Campus"
              >
                <MenuItem value="all">All Campuses</MenuItem>
                <MenuItem value="main">Main Campus</MenuItem>
                <MenuItem value="north">North Campus</MenuItem>
                <MenuItem value="south">South Campus</MenuItem>
              </Select>
            </FormControl>
          </Stack>

          {/* Tags */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Tags
            </Typography>

            <Stack direction="row" spacing={1} mb={1} flexWrap="wrap" gap={1}>
              {formData.tags?.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  onDelete={() => handleRemoveTag(tag)}
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Stack>

            <Stack direction="row" spacing={1}>
              <TextField
                size="small"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
                placeholder="Add tag..."
              />
              <Button variant="outlined" onClick={handleAddTag}>
                Add Tag
              </Button>
            </Stack>
          </Box>

          {/* Switches */}
          <Stack direction="row" spacing={3}>
            <FormControlLabel
              control={
                <Switch
                  checked={formData.isUrgent}
                  onChange={(e) => handleChange('isUrgent', e.target.checked)}
                  color="error"
                />
              }
              label="Mark as Urgent"
            />

            <FormControlLabel
              control={
                <Switch
                  checked={formData.isPinned}
                  onChange={(e) => handleChange('isPinned', e.target.checked)}
                  color="warning"
                />
              }
              label="Pin to Top"
            />
          </Stack>

          {/* Actions */}
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button
              variant="outlined"
              startIcon={<Cancel />}
              onClick={() => navigate('/admin')}
              disabled={isSubmitting}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              startIcon={<Save />}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : isEdit ? 'Update' : 'Create'}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Paper>
  );
};
