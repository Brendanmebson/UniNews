import { useState } from 'react';
import {
  Container,
  Paper,
  Avatar,
  Typography,
  Box,
  Button,
  TextField,
  Stack,
  Divider,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  Chip,
  Alert,
  IconButton,
  Tab,
  Tabs,
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  PhotoCamera,
  Bookmark,
  History,
  Settings,
  Notifications,
} from '@mui/icons-material';
import { useAuthStore } from '../store/authStore';
import { useQuery } from '@tanstack/react-query';
import { announcementService } from '../services/announcementService';
import { AnnouncementCard } from '../components/announcements/AnnouncementCard';
import { CATEGORIES } from '../utils/constants';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

export const Profile = () => {
  const { user, setUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    campus: user?.campus || '',
  });

  const [preferences, setPreferences] = useState<{
    theme: 'light' | 'dark';
    notifications: boolean;
    categories: string[];
  }>({
    theme: (user?.preferences?.theme as 'light' | 'dark') || 'light',
    notifications: user?.preferences?.notifications ?? true,
    categories: (user?.preferences?.categories as string[]) || [],
  });

  const { data: announcements = [] } = useQuery({
    queryKey: ['announcements'],
    queryFn: () => announcementService.getAll(),
  });

  const bookmarkedIds = JSON.parse(localStorage.getItem('bookmarks') || '[]');
  const bookmarkedAnnouncements = announcements.filter((a: any) => bookmarkedIds.includes(a.id));

  const viewedIds = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
  const recentlyViewed = announcements
    .filter((a: any) => viewedIds.includes(a.id))
    .slice(0, 5);

  const handleSave = () => {
    if (user) {
      const updatedUser = { ...user, ...formData, preferences };
      setUser(updatedUser as any);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setIsEditing(false);
      setSuccessMessage('Profile updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      campus: user?.campus || '',
    });
    setIsEditing(false);
  };

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (user) {
          const updatedUser = { ...user, avatar: reader.result as string };
          setUser(updatedUser as any);
          localStorage.setItem('user', JSON.stringify(updatedUser));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCategoryToggle = (category: string) => {
    const newCategories = preferences.categories.includes(category)
      ? preferences.categories.filter((c) => c !== category)
      : [...preferences.categories, category];
    setPreferences({ ...preferences, categories: newCategories });
  };

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5" color="text.secondary">
          Please log in to view your profile
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      {/* Profile & Main Content */}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
        {/* Profile Card */}
        <Paper elevation={3} sx={{ p: 3, textAlign: 'center', flex: 1 }}>
          <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
            <Avatar src={user.avatar} alt={user.name} sx={{ width: 150, height: 150, mx: 'auto' }} />
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="avatar-upload"
              type="file"
              onChange={handleAvatarChange}
            />
            <label htmlFor="avatar-upload">
              <IconButton
                component="span"
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  bgcolor: 'primary.main',
                  color: 'white',
                  '&:hover': { bgcolor: 'primary.dark' },
                }}
              >
                <PhotoCamera />
              </IconButton>
            </label>
          </Box>

          <Typography variant="h5" fontWeight={700} gutterBottom>
            {user.name}
          </Typography>

          <Chip label={user.role.toUpperCase()} color="primary" sx={{ mb: 2 }} />

          <Typography variant="body2" color="text.secondary" gutterBottom>
            {user.email}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Campus: {user.campus}
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Stack spacing={2}>
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Bookmarks
              </Typography>
              <Typography variant="h6" fontWeight={700}>
                {bookmarkedAnnouncements.length}
              </Typography>
            </Box>

            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Recently Viewed
              </Typography>
              <Typography variant="h6" fontWeight={700}>
                {recentlyViewed.length}
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Main Tabs */}
        <Paper elevation={3} sx={{ flex: 2 }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={tabValue}
              onChange={(_, newValue) => setTabValue(newValue)}
              aria-label="profile tabs"
              variant="scrollable"
              scrollButtons
            >
              <Tab icon={<Edit />} label="Edit Profile" />
              <Tab icon={<Bookmark />} label="Bookmarks" />
              <Tab icon={<History />} label="Recent" />
              <Tab icon={<Settings />} label="Preferences" />
            </Tabs>
          </Box>

          {/* Edit Profile Tab */}
          <TabPanel value={tabValue} index={0}>
            <Stack spacing={3} sx={{ p: 3 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight={600}>
                  Personal Information
                </Typography>
                {!isEditing ? (
                  <Button variant="outlined" startIcon={<Edit />} onClick={() => setIsEditing(true)}>
                    Edit
                  </Button>
                ) : (
                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined" startIcon={<Cancel />} onClick={handleCancel}>
                      Cancel
                    </Button>
                    <Button variant="contained" startIcon={<Save />} onClick={handleSave}>
                      Save
                    </Button>
                  </Stack>
                )}
              </Stack>

              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!isEditing}
                />
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!isEditing}
                />
                <TextField
                  fullWidth
                  label="Campus"
                  value={formData.campus}
                  onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                  disabled={!isEditing}
                  select
                  SelectProps={{ native: true }}
                >
                  <option value="main">Main Campus</option>
                  <option value="north">North Campus</option>
                  <option value="south">South Campus</option>
                </TextField>
                <TextField fullWidth label="Role" value={user.role} disabled helperText="Contact admin to change your role" />
              </Stack>
            </Stack>
          </TabPanel>

          {/* Bookmarks Tab */}
          <TabPanel value={tabValue} index={1}>
            <Stack spacing={2} sx={{ p: 3 }}>
              {bookmarkedAnnouncements.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Bookmark sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    No bookmarks yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Bookmark announcements to save them for later
                  </Typography>
                </Box>
              ) : (
                bookmarkedAnnouncements.slice(0, 3).map((announcement: any) => (
                  <AnnouncementCard key={announcement.id} announcement={announcement} />
                ))
              )}
            </Stack>
          </TabPanel>

          {/* Recent Tab */}
          <TabPanel value={tabValue} index={2}>
            <Stack spacing={2} sx={{ p: 3 }}>
              {recentlyViewed.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <History sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    No recent activity
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Start browsing announcements to see them here
                  </Typography>
                </Box>
              ) : (
                recentlyViewed.map((announcement: any) => (
                  <Card key={announcement.id} variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle1" fontWeight={600}>
                        {announcement.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {announcement.summary}
                      </Typography>
                    </CardContent>
                  </Card>
                ))
              )}
            </Stack>
          </TabPanel>

          {/* Preferences Tab */}
          <TabPanel value={tabValue} index={3}>
            <Stack spacing={3} sx={{ p: 3 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={preferences.notifications}
                    onChange={(e) => setPreferences({ ...preferences, notifications: e.target.checked })}
                  />
                }
                label="Enable Notifications"
              />

              <Typography variant="body2" color="text.secondary">
                Category Preferences
              </Typography>

              <Stack direction="row" spacing={1} flexWrap="wrap">
                {CATEGORIES.map((category) => (
                  <Chip
                    key={category.value}
                    label={category.label}
                    onClick={() => handleCategoryToggle(category.value)}
                    sx={{
                      bgcolor: preferences.categories.includes(category.value) ? category.color : 'transparent',
                      color: preferences.categories.includes(category.value) ? 'white' : 'text.primary',
                      borderColor: category.color,
                    }}
                    variant={preferences.categories.includes(category.value) ? 'filled' : 'outlined'}
                  />
                ))}
              </Stack>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button variant="contained" onClick={handleSave} startIcon={<Save />}>
                  Save Preferences
                </Button>
              </Box>
            </Stack>
          </TabPanel>
        </Paper>
      </Stack>

      {/* Quick Stats */}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ mt: 3 }}>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Member Since
                </Typography>
                <Typography variant="h6" fontWeight={600}>
                  Nov 2024
                </Typography>
              </Box>
              <Notifications color="primary" sx={{ fontSize: 40, opacity: 0.3 }} />
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Forum Posts
                </Typography>
                <Typography variant="h6" fontWeight={600}>
                  0
                </Typography>
              </Box>
              <History color="primary" sx={{ fontSize: 40, opacity: 0.3 }} />
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Engagement Score
                </Typography>
                <Typography variant="h6" fontWeight={600}>
                  {bookmarkedAnnouncements.length * 10}%
                </Typography>
              </Box>
              <Settings color="primary" sx={{ fontSize: 40, opacity: 0.3 }} />
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
};
