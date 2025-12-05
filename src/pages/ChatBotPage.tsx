import { Container, Box, Typography, Paper, Stack } from '@mui/material';
import { ChatBot } from '../components/chatbot/ChatBot';
import { SmartToy, Speed, School, TrendingUp } from '@mui/icons-material';

export const ChatBotPage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          AI Assistant
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Get instant answers about announcements, events, and campus information
        </Typography>
      </Box>

      {/* Flex Layout */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 4,
        }}
      >
        {/* Features Column */}
        <Stack spacing={2} sx={{ width: { xs: '100%', md: '35%' } }}>
          <Paper sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <SmartToy color="primary" fontSize="large" />
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  Smart Search
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Natural language queries for announcements
                </Typography>
              </Box>
            </Stack>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Speed color="primary" fontSize="large" />
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  Instant Responses
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Get answers in seconds, 24/7
                </Typography>
              </Box>
            </Stack>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <School color="primary" fontSize="large" />
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  Campus Knowledge
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Comprehensive information database
                </Typography>
              </Box>
            </Stack>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <TrendingUp color="primary" fontSize="large" />
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  Always Learning
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Continuously improving with updates
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Stack>

        {/* Chatbot */}
        <Box sx={{ flexGrow: 1 }}>
          <ChatBot />
        </Box>
      </Box>
    </Container>
  );
};
