import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';

import {
  Notifications,
  Brightness4,
  Brightness7,
  Chat,
  Forum,
  Home,
  AdminPanelSettings,
  Menu as MenuIcon
} from '@mui/icons-material';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useAppStore } from '../../store/appStore';

export const Header = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuthStore();
  const { theme, toggleTheme } = useAppStore();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) =>
    setAnchorEl(event.currentTarget);

  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleClose();
  };

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  const mobileMenuItems = [
    { label: 'Home', icon: <Home />, path: '/home' },
    { label: 'Forums', icon: <Forum />, path: '/forums' },
    { label: 'Chatbot', icon: <Chat />, path: '/chatbot' }
  ];

  return (
    <>
      <AppBar position="sticky" elevation={2}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* LEFT */}
          <Box
            sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            onClick={() => navigate('/home')}
          >
            <Typography variant="h5" fontWeight={700}>
              Uni<span style={{ color: '#ffd700' }}>News</span>
            </Typography>

            <Typography
              variant="caption"
              sx={{
                ml: 1,
                opacity: 0.7,
                display: { xs: 'none', sm: 'block' }
              }}
            >
              Campus Digital Hub
            </Typography>
          </Box>

          {/* MOBILE MENU ICON */}
          <IconButton
            sx={{ display: { xs: 'flex', md: 'none' } }}
            color="inherit"
            onClick={toggleDrawer}
          >
            <MenuIcon />
          </IconButton>

          {/* DESKTOP NAV */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 1
            }}
          >
            <IconButton color="inherit" onClick={() => navigate('/home')}>
              <Home />
            </IconButton>

            <IconButton color="inherit" onClick={() => navigate('/forums')}>
              <Forum />
            </IconButton>

            <IconButton color="inherit" onClick={() => navigate('/chatbot')}>
              <Chat />
            </IconButton>

            <IconButton color="inherit" onClick={toggleTheme}>
              {theme === 'dark' ? <Brightness7 /> : <Brightness4 />}
            </IconButton>

            <IconButton color="inherit">
              <Badge badgeContent={3} color="error">
                <Notifications />
              </Badge>
            </IconButton>

            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <Button
                    color="inherit"
                    startIcon={<AdminPanelSettings />}
                    onClick={() => navigate('/admin')}
                  >
                    Admin
                  </Button>
                )}

                <IconButton onClick={handleMenu} color="inherit">
                  <Avatar src={user?.avatar} alt={user?.name} />
                </IconButton>

                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                  <MenuItem
                    onClick={() => {
                      navigate('/profile');
                      handleClose();
                    }}
                  >
                    Profile
                  </MenuItem>

                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </Menu>
              </>
            ) : (
              <Button color="inherit" onClick={() => navigate('/login')}>
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        <Box sx={{ width: 260 }}>

          {/* USER SECTION */}
          {isAuthenticated && (
            <Box sx={{ p: 2, textAlign: 'center' }}>
              <Avatar
                src={user?.avatar}
                sx={{ width: 60, height: 60, margin: 'auto' }}
              />
              <Typography mt={1} fontWeight={600}>
                {user?.name}
              </Typography>
            </Box>
          )}

          <Divider />

          {/* MAIN LINKS */}
          <List>
            {mobileMenuItems.map((item) => (
              <ListItem key={item.label} disablePadding>
                <ListItemButton
                  onClick={() => {
                    navigate(item.path);
                    toggleDrawer();
                  }}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider />

          {/* SETTINGS */}
          <List>
            <ListItem disablePadding>
              <ListItemButton onClick={toggleTheme}>
                <ListItemIcon>
                  {theme === 'dark' ? <Brightness7 /> : <Brightness4 />}
                </ListItemIcon>
                <ListItemText primary="Toggle Theme" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton>
                <ListItemIcon>
                  <Notifications />
                </ListItemIcon>
                <ListItemText primary="Notifications" />
              </ListItemButton>
            </ListItem>

            {isAuthenticated && user?.role === 'admin' && (
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => {
                    navigate('/admin');
                    toggleDrawer();
                  }}
                >
                  <ListItemIcon>
                    <AdminPanelSettings />
                  </ListItemIcon>
                  <ListItemText primary="Admin Panel" />
                </ListItemButton>
              </ListItem>
            )}
          </List>

          <Divider />

          {/* AUTH */}
          <List>
            {isAuthenticated ? (
              <>
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() => {
                      navigate('/profile');
                      toggleDrawer();
                    }}
                  >
                    <ListItemText primary="Profile" />
                  </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() => {
                      handleLogout();
                      toggleDrawer();
                    }}
                  >
                    <ListItemText primary="Logout" />
                  </ListItemButton>
                </ListItem>
              </>
            ) : (
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => {
                    navigate('/login');
                    toggleDrawer();
                  }}
                >
                  <ListItemText primary="Login" />
                </ListItemButton>
              </ListItem>
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
};
