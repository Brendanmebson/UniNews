import { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  IconButton,
  Typography,
  Avatar,
  Stack,
  Chip,
  CircularProgress,
} from '@mui/material';
import { Send, SmartToy, Person } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '../../types';
import { useQuery } from '@tanstack/react-query';
import { announcementService } from '../../services/announcementService';

export const ChatBot = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m UniNews AI Assistant. I can help you find announcements, answer questions about campus events, and provide information. How can I help you today?',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: announcements = [] } = useQuery({
    queryKey: ['announcements'],
    queryFn: () => announcementService.getAll(),
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();

    // Search for announcements
    if (input.includes('exam') || input.includes('test')) {
      const examAnnouncements = announcements.filter(
        (a) => a.title.toLowerCase().includes('exam') || a.content.toLowerCase().includes('exam')
      );
      if (examAnnouncements.length > 0) {
        const latest = examAnnouncements[0];
        return `I found information about exams: "${latest.title}". ${latest.summary} Would you like more details?`;
      }
    }

    if (input.includes('event') || input.includes('fest')) {
      const eventAnnouncements = announcements.filter((a) => a.category === 'Events');
      if (eventAnnouncements.length > 0) {
        return `Here are upcoming events:\n${eventAnnouncements
          .slice(0, 3)
          .map((e) => `• ${e.title}`)
          .join('\n')}\n\nWould you like details about any specific event?`;
      }
    }

    if (input.includes('library')) {
      const libraryAnnouncements = announcements.filter(
        (a) => a.title.toLowerCase().includes('library') || a.content.toLowerCase().includes('library')
      );
      if (libraryAnnouncements.length > 0) {
        return `${libraryAnnouncements[0].summary}`;
      }
    }

    if (input.includes('urgent') || input.includes('emergency')) {
      const urgentAnnouncements = announcements.filter((a) => a.isUrgent);
      if (urgentAnnouncements.length > 0) {
        return `⚠️ Urgent announcements:\n${urgentAnnouncements
          .map((a) => `• ${a.title}`)
          .join('\n')}`;
      }
      return 'There are no urgent announcements at the moment.';
    }

    if (input.includes('latest') || input.includes('recent') || input.includes('new')) {
      const latest = announcements.slice(0, 3);
      return `Here are the latest announcements:\n${latest
        .map((a) => `• ${a.title} (${a.category})`)
        .join('\n')}`;
    }

    if (input.includes('hello') || input.includes('hi')) {
      return 'Hello! How can I assist you with campus announcements today?';
    }

    if (input.includes('help')) {
      return `I can help you with:
- Finding announcements by topic (exams, events, library, etc.)
- Showing urgent or recent announcements
- Providing details about specific events
- Answering general campus questions

Just ask me anything!`;
    }

    // Default response
    return `I found ${announcements.length} total announcements. You can ask me about:
- Exams and academic updates
- Campus events and activities
- Library hours and facilities
- Urgent notifications
- Recent announcements

What would you like to know?`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const response = generateResponse(input);
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        height: '600px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          bgcolor: 'primary.main',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Avatar sx={{ bgcolor: 'primary.dark' }}>
          <SmartToy />
        </Avatar>
        <Box>
          <Typography variant="h6" fontWeight={600}>
            UniNews AI Assistant
          </Typography>
          <Typography variant="caption">Always here to help</Typography>
        </Box>
      </Box>

      {/* Suggested Questions */}
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="caption" color="text.secondary" gutterBottom>
          Quick questions:
        </Typography>
        <Stack direction="row" spacing={1} mt={1} flexWrap="wrap" gap={1}>
          <Chip
            label="Latest announcements"
            size="small"
            onClick={() => setInput('Show me latest announcements')}
          />
          <Chip
            label="Upcoming exams"
            size="small"
            onClick={() => setInput('When are the exams?')}
          />
          <Chip
            label="Events"
            size="small"
            onClick={() => setInput('What events are coming up?')}
          />
        </Stack>
      </Box>

      {/* Messages */}
      <Box
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          p: 2,
          bgcolor: 'background.default',
        }}
      >
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    gap: 1,
                    maxWidth: '70%',
                    flexDirection: message.role === 'user' ? 'row-reverse' : 'row',
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: message.role === 'user' ? 'secondary.main' : 'primary.main',
                      width: 32,
                      height: 32,
                    }}
                  >
                    {message.role === 'user' ? <Person /> : <SmartToy />}
                  </Avatar>
                  <Paper
                    sx={{
                      p: 2,
                      bgcolor: message.role === 'user' ? 'primary.main' : 'background.paper',
                      color: message.role === 'user' ? 'white' : 'text.primary',
                    }}
                  >
                    <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                      {message.content}
                    </Typography>
                  </Paper>
                </Box>
              </Box>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
              <SmartToy />
            </Avatar>
            <Paper sx={{ p: 2 }}>
              <CircularProgress size={20} />
            </Paper>
          </Box>
        )}

        <div ref={messagesEndRef} />
      </Box>

      {/* Input */}
      <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <TextField
            fullWidth
            multiline
            maxRows={3}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about announcements..."
            variant="outlined"
          />
          <IconButton
            color="primary"
            onClick={handleSend}
            disabled={!input.trim()}
            sx={{
              bgcolor: 'primary.main',
              color: 'white',
              '&:hover': { bgcolor: 'primary.dark' },
              '&:disabled': { bgcolor: 'action.disabledBackground' },
            }}
          >
            <Send />
          </IconButton>
        </Box>
      </Box>
    </Paper>
  );
};