import { Box, Container, Typography, Grid, Card, Chip, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import {
  Dashboard,
  Assessment,
  Group,
  VerifiedUser,
  TrendingUp,
  Insights,
} from '@mui/icons-material';

const Screenshots = () => {
  const theme = useTheme();

  const screenshots = [
    {
      title: 'Executive Dashboard',
      description: 'Beautiful, intuitive dashboard with real-time KPIs and actionable insights.',
      icon: <Dashboard />,
      category: 'Overview',
      features: ['Real-time KPIs', 'Trend Analysis', 'Quick Actions'],
    },
    {
      title: 'Analysis Results',
      description: 'Detailed employee analysis with invisible work breakdown and Hidden Hero scoring.',
      icon: <Assessment />,
      category: 'Analysis',
      features: ['8 Categories', 'Impact Score', 'Recognition Gap'],
    },
    {
      title: 'Team Comparison',
      description: 'Side-by-side comparison of multiple employees with leaderboards and insights.',
      icon: <Group />,
      category: 'Team Intelligence',
      features: ['Multi-Employee', 'Leaderboards', 'Benchmarking'],
    },
    {
      title: 'Validation Center',
      description: 'Manager approval workflow with confidence scoring and validation tracking.',
      icon: <VerifiedUser />,
      category: 'Workflow',
      features: ['Approval System', 'Confidence Score', 'Audit Trail'],
    },
    {
      title: 'Performance Insights',
      description: 'AI-generated insights with strengths, growth areas, and recommendations.',
      icon: <Insights />,
      category: 'Intelligence',
      features: ['AI Insights', 'Recommendations', 'Development Plans'],
    },
    {
      title: 'Trend Analytics',
      description: 'Historical data visualization showing invisible work patterns over time.',
      icon: <TrendingUp />,
      category: 'Analytics',
      features: ['Time Series', 'Pattern Detection', 'Forecasting'],
    },
  ];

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
                label="Product Screenshots"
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
                See HiddenImpact™ in Action
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ maxWidth: 700, mx: 'auto', lineHeight: 1.7 }}
              >
                Explore our intuitive interface designed for modern workforce intelligence.
              </Typography>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* Screenshots Grid */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={4}>
          {screenshots.map((screenshot, index) => (
            <Grid item xs={12} md={6} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    background: theme.palette.mode === 'light'
                      ? 'white'
                      : theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: theme.shadows[12],
                      transform: 'translateY(-8px)',
                    },
                  }}
                >
                  {/* Screenshot Placeholder */}
                  <Box
                    sx={{
                      height: 300,
                      background: theme.palette.gradient.premium,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Box
                        sx={{
                          width: 80,
                          height: 80,
                          borderRadius: 3,
                          backgroundColor: 'rgba(255, 255, 255, 0.2)',
                          backdropFilter: 'blur(10px)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                        }}
                      >
                        {screenshot.icon}
                      </Box>
                    </Box>
                    <Typography
                      variant="overline"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        color: 'white',
                        backgroundColor: 'rgba(0, 0, 0, 0.3)',
                        backdropFilter: 'blur(10px)',
                        px: 2,
                        py: 0.5,
                        borderRadius: 1,
                        fontWeight: 600,
                      }}
                    >
                      {screenshot.category}
                    </Typography>
                  </Box>

                  {/* Content */}
                  <Box sx={{ p: 3 }}>
                    <Typography variant="h5" sx={{ mb: 1.5, fontWeight: 600 }}>
                      {screenshot.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {screenshot.description}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {screenshot.features.map((feature, featureIndex) => (
                        <Chip
                          key={featureIndex}
                          label={feature}
                          size="small"
                          sx={{
                            backgroundColor: theme.palette.primary.main + '15',
                            color: theme.palette.primary.main,
                            fontWeight: 500,
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Note Section */}
      <Container maxWidth="lg" sx={{ pb: { xs: 8, md: 12 } }}>
        <Box
          sx={{
            background: theme.palette.mode === 'light'
              ? theme.palette.background.paper
              : theme.palette.background.default,
            borderRadius: 3,
            p: 4,
            textAlign: 'center',
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Want to See More?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Schedule a personalized demo to explore all features and see how HiddenImpact™ can transform your team.
          </Typography>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: theme.palette.gradient.premium,
              color: 'white',
              border: 'none',
              padding: '12px 32px',
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            Schedule Demo
          </motion.button>
        </Box>
      </Container>
    </Box>
  );
};

export default Screenshots;

// Made with Bob
