import { Box, Container, Typography, Chip, Card, CardContent, useTheme } from '@mui/material';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  RadioButtonUnchecked,
  Rocket,
  Code,
  Cloud,
  Psychology,
  IntegrationInstructions,
  Smartphone,
} from '@mui/icons-material';

const Roadmap = () => {
  const theme = useTheme();

  const roadmapItems = [
    {
      quarter: 'Q4 2024',
      status: 'completed',
      title: 'Core Platform Launch',
      description: 'Initial release with AI-powered invisible work analysis and Hidden Hero scoring.',
      features: [
        'Multi-format file upload (TXT, CSV, PDF, DOCX)',
        'AI-powered analysis of 8 invisible work categories',
        'Hidden Hero scoring algorithm',
        'Executive dashboard with KPIs',
        'Team comparison and leaderboards',
      ],
      icon: <Rocket />,
    },
    {
      quarter: 'Q1 2025',
      status: 'completed',
      title: 'Enterprise Features',
      description: 'Advanced security, validation workflows, and enterprise integrations.',
      features: [
        'Validation Center with approval workflow',
        'Role-based access control (RBAC)',
        'SOC 2 Type II certification',
        'REST API for integrations',
        'Batch processing for large datasets',
      ],
      icon: <CheckCircle />,
    },
    {
      quarter: 'Q2 2025',
      status: 'in-progress',
      title: 'MCP Server Integration',
      description: 'Model Context Protocol server for seamless AI assistant integration.',
      features: [
        'MCP server for Claude Desktop integration',
        'Natural language queries for analysis',
        'Conversational insights and recommendations',
        'Context-aware AI assistance',
        'Multi-modal analysis support',
      ],
      icon: <Psychology />,
    },
    {
      quarter: 'Q3 2025',
      status: 'planned',
      title: 'Mobile Applications',
      description: 'Native iOS and Android apps for on-the-go workforce intelligence.',
      features: [
        'React Native mobile app',
        'Push notifications for insights',
        'Offline analysis capabilities',
        'Mobile-optimized dashboards',
        'Biometric authentication',
      ],
      icon: <Smartphone />,
    },
    {
      quarter: 'Q4 2025',
      status: 'planned',
      title: 'Advanced Integrations',
      description: 'Deep integrations with popular workplace tools and platforms.',
      features: [
        'Slack bot for real-time analysis',
        'Microsoft Teams integration',
        'GitHub contribution analysis',
        'Jira ticket analysis',
        'Google Workspace integration',
      ],
      icon: <IntegrationInstructions />,
    },
    {
      quarter: 'Q1 2026',
      status: 'planned',
      title: 'AI Enhancements',
      description: 'Next-generation AI capabilities and predictive analytics.',
      features: [
        'Predictive leadership identification',
        'Automated development plans',
        'Sentiment analysis from communications',
        'Career path recommendations',
        'Team dynamics prediction',
      ],
      icon: <Psychology />,
    },
    {
      quarter: 'Q2 2026',
      status: 'planned',
      title: 'Enterprise Cloud',
      description: 'Multi-region deployment and advanced enterprise features.',
      features: [
        'Multi-region data residency',
        'On-premise deployment option',
        'Advanced audit logging',
        'Custom ML model training',
        'White-label solutions',
      ],
      icon: <Cloud />,
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return theme.palette.success.main;
      case 'in-progress':
        return theme.palette.primary.main;
      case 'planned':
        return theme.palette.text.secondary;
      default:
        return theme.palette.text.secondary;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle />;
      case 'in-progress':
        return <RadioButtonUnchecked />;
      case 'planned':
        return <RadioButtonUnchecked />;
      default:
        return <RadioButtonUnchecked />;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'planned':
        return 'Planned';
      default:
        return 'Planned';
    }
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: theme.palette.mode === 'light'
            ? 'linear-gradient(180deg, #F9FAFB 0%, #FFFFFF 100%)'
            : 'linear-gradient(180deg, #0F172A 0%, #1E293B 100%)',
          pt: { xs: 8, md: 12 },
          pb: { xs: 6, md: 8 },
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Chip
                label="Product Roadmap"
                sx={{
                  mb: 3,
                  background: theme.palette.gradient.premium,
                  color: 'white',
                  fontWeight: 600,
                  px: 2,
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
                  fontWeight: 800,
                  mb: 3,
                  background: theme.palette.gradient.premium,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Our Vision for the Future
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ maxWidth: 700, mx: 'auto', lineHeight: 1.7 }}
              >
                See what we're building to make HiddenImpact™ the most powerful workforce intelligence platform.
              </Typography>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* Roadmap Timeline */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box sx={{ position: 'relative' }}>
          {roadmapItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  gap: 4,
                  mb: 6,
                  position: 'relative',
                  '&::before': index < roadmapItems.length - 1 ? {
                    content: '""',
                    position: 'absolute',
                    left: 31,
                    top: 64,
                    bottom: -48,
                    width: 2,
                    background: theme.palette.divider,
                  } : {},
                }}
              >
                {/* Timeline Dot */}
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: 2,
                    background: getStatusColor(item.status) + '20',
                    border: `2px solid ${getStatusColor(item.status)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: getStatusColor(item.status),
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  {item.icon}
                </Box>

                {/* Content */}
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Typography
                      variant="overline"
                      sx={{
                        color: getStatusColor(item.status),
                        fontWeight: 600,
                        fontSize: '0.875rem',
                      }}
                    >
                      {item.quarter}
                    </Typography>
                    <Chip
                      label={getStatusLabel(item.status)}
                      size="small"
                      sx={{
                        backgroundColor: getStatusColor(item.status) + '20',
                        color: getStatusColor(item.status),
                        fontWeight: 600,
                      }}
                    />
                  </Box>

                  <Card
                    sx={{
                      background: theme.palette.mode === 'light'
                        ? 'white'
                        : theme.palette.background.paper,
                      border: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h5" sx={{ mb: 1.5, fontWeight: 600 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        {item.description}
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        {item.features.map((feature, featureIndex) => (
                          <Box
                            key={featureIndex}
                            sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
                          >
                            {getStatusIcon(item.status)}
                            <Typography variant="body2" color="text.secondary">
                              {feature}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Container>

      {/* CTA Section */}
      <Container maxWidth="lg" sx={{ pb: { xs: 8, md: 12 } }}>
        <Box
          sx={{
            background: theme.palette.gradient.premium,
            borderRadius: 4,
            p: { xs: 4, md: 6 },
            textAlign: 'center',
            color: 'white',
          }}
        >
          <Typography variant="h3" sx={{ mb: 2, fontWeight: 700 }}>
            Shape the Future with Us
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
            Have ideas for features? We'd love to hear from you. Join our community and help shape the roadmap.
          </Typography>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: 'white',
              color: theme.palette.primary.main,
              border: 'none',
              padding: '14px 32px',
              fontSize: '1.125rem',
              fontWeight: 600,
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            Join Community
          </motion.button>
        </Box>
      </Container>
    </Box>
  );
};

export default Roadmap;

// Made with Bob
