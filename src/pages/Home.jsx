import { Box, Container, Typography, Button, Grid, Card, CardContent, Chip, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Visibility,
  EmojiEvents,
  Speed,
  Security,
  Analytics,
  AutoAwesome,
  CheckCircle,
  ArrowForward,
} from '@mui/icons-material';

const Home = () => {
  const theme = useTheme();

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const problems = [
    {
      icon: <Visibility />,
      title: 'Invisible Contributions',
      description: 'Critical work like mentoring, documentation, and cross-team collaboration goes unrecognized in traditional performance reviews.',
    },
    {
      icon: <TrendingUp />,
      title: 'Missed Leadership Potential',
      description: 'High-impact employees who drive team success remain hidden, leading to poor promotion decisions and talent loss.',
    },
    {
      icon: <EmojiEvents />,
      title: 'Recognition Gap',
      description: 'Employees doing essential invisible work feel undervalued, leading to decreased motivation and retention issues.',
    },
  ];

  const features = [
    {
      icon: <AutoAwesome />,
      title: 'AI-Powered Analysis',
      description: 'Advanced NLP analyzes work artifacts to surface invisible contributions automatically.',
      color: theme.palette.primary.main,
    },
    {
      icon: <Analytics />,
      title: 'Hidden Hero Scoring',
      description: 'Proprietary algorithm identifies high-impact employees whose work goes unrecognized.',
      color: theme.palette.secondary.main,
    },
    {
      icon: <Speed />,
      title: 'Real-Time Insights',
      description: 'Instant analysis of Slack messages, emails, documents, and code contributions.',
      color: theme.palette.success.main,
    },
    {
      icon: <Security />,
      title: 'Enterprise Security',
      description: 'Bank-level encryption, SOC 2 compliance, and complete data privacy.',
      color: theme.palette.warning.main,
    },
  ];

  const benefits = [
    'Identify future leaders before competitors do',
    'Reduce turnover by recognizing hidden contributors',
    'Make data-driven promotion decisions',
    'Build a culture of recognition and transparency',
    'Optimize team composition and collaboration',
    'Quantify impact of invisible work',
  ];

  const stats = [
    { value: '85%', label: 'Work Goes Unrecognized' },
    { value: '3x', label: 'Higher Retention' },
    { value: '40%', label: 'Better Promotions' },
    { value: '10min', label: 'Analysis Time' },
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
          pb: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decoration */}
        <Box
          sx={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: theme.palette.gradient.premium,
            opacity: 0.1,
            filter: 'blur(100px)',
          }}
        />
        
        <Container maxWidth="lg">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <Box sx={{ textAlign: 'center', maxWidth: 900, mx: 'auto' }}>
              <motion.div variants={fadeInUp}>
                <Chip
                  label="Powered by AI"
                  sx={{
                    mb: 3,
                    background: theme.palette.gradient.premium,
                    color: 'white',
                    fontWeight: 600,
                    px: 2,
                  }}
                />
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                    fontWeight: 800,
                    mb: 3,
                    background: theme.palette.gradient.premium,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Surface Invisible Work
                </Typography>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: '1.25rem', sm: '1.5rem', md: '2rem' },
                    fontWeight: 600,
                    mb: 2,
                    color: theme.palette.text.primary,
                  }}
                >
                  Recognize Hidden Value. Develop Future Leaders.
                </Typography>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.25rem' },
                    color: theme.palette.text.secondary,
                    mb: 4,
                    maxWidth: 700,
                    mx: 'auto',
                    lineHeight: 1.7,
                  }}
                >
                  HiddenImpact™ uses AI to identify employees whose critical contributions—mentoring, 
                  documentation, cross-team collaboration—go unrecognized in traditional performance reviews.
                </Typography>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForward />}
                    sx={{
                      background: theme.palette.gradient.premium,
                      color: 'white',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.125rem',
                      fontWeight: 600,
                      '&:hover': {
                        background: theme.palette.gradient.premium,
                        opacity: 0.9,
                      },
                    }}
                  >
                    Start Free Trial
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1.125rem',
                      fontWeight: 600,
                      borderWidth: 2,
                      '&:hover': {
                        borderWidth: 2,
                      },
                    }}
                  >
                    Watch Demo
                  </Button>
                </Box>
              </motion.div>

              {/* Stats */}
              <motion.div variants={fadeInUp}>
                <Grid container spacing={3} sx={{ mt: 6 }}>
                  {stats.map((stat, index) => (
                    <Grid item xs={6} sm={3} key={index}>
                      <Box>
                        <Typography
                          variant="h3"
                          sx={{
                            fontWeight: 800,
                            background: theme.palette.gradient.premium,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            mb: 0.5,
                          }}
                        >
                          {stat.value}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {stat.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Problem Statement */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            variant="overline"
            sx={{
              color: theme.palette.primary.main,
              fontWeight: 600,
              fontSize: '0.875rem',
            }}
          >
            The Challenge
          </Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 2, fontWeight: 700 }}>
            The Invisible Work Crisis
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 700, mx: 'auto' }}
          >
            85% of critical workplace contributions go unrecognized, leading to poor retention and missed leadership opportunities.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {problems.map((problem, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    height: '100%',
                    background: theme.palette.mode === 'light'
                      ? 'white'
                      : theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    '&:hover': {
                      boxShadow: theme.shadows[8],
                      transform: 'translateY(-4px)',
                      transition: 'all 0.3s ease',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        background: theme.palette.gradient.premium,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3,
                      }}
                    >
                      {problem.icon}
                    </Box>
                    <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                      {problem.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {problem.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Solution Section */}
      <Box
        sx={{
          background: theme.palette.mode === 'light'
            ? theme.palette.background.paper
            : theme.palette.background.default,
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="overline"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
                fontSize: '0.875rem',
              }}
            >
              The Solution
            </Typography>
            <Typography variant="h2" sx={{ mt: 1, mb: 2, fontWeight: 700 }}>
              AI-Powered Workforce Intelligence
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: 700, mx: 'auto' }}
            >
              Automatically surface and quantify invisible work to make better talent decisions.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: feature.color + '20',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Benefits Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography
              variant="overline"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
                fontSize: '0.875rem',
              }}
            >
              Benefits
            </Typography>
            <Typography variant="h2" sx={{ mt: 1, mb: 3, fontWeight: 700 }}>
              Transform Your Talent Strategy
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              HiddenImpact™ helps you identify and develop your most valuable employees before your competitors do.
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <CheckCircle sx={{ color: theme.palette.success.main }} />
                    <Typography variant="body1">{benefit}</Typography>
                  </Box>
                </motion.div>
              ))}
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                background: theme.palette.gradient.premium,
                borderRadius: 4,
                p: 6,
                color: 'white',
                textAlign: 'center',
              }}
            >
              <Typography variant="h3" sx={{ mb: 2, fontWeight: 700 }}>
                Ready to Get Started?
              </Typography>
              <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>
                Join leading companies using HiddenImpact™ to build better teams.
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: 'white',
                  color: theme.palette.primary.main,
                  px: 4,
                  py: 1.5,
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  },
                }}
              >
                Start Free Trial
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;

// Made with Bob
