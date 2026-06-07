import { Box, Container, Typography, Grid, Card, CardContent, Avatar, Chip, Link, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import {
  Code,
  Psychology,
  Rocket,
  EmojiEvents,
  GitHub,
  LinkedIn,
  Email,
} from '@mui/icons-material';

const About = () => {
  const theme = useTheme();

  const values = [
    {
      icon: <Psychology />,
      title: 'AI-First',
      description: 'We believe AI should augment human decision-making, not replace it. Our platform combines cutting-edge AI with human expertise.',
    },
    {
      icon: <EmojiEvents />,
      title: 'Recognition Matters',
      description: 'Every contribution deserves recognition. We are committed to surfacing invisible work and building cultures of appreciation.',
    },
    {
      icon: <Rocket />,
      title: 'Innovation',
      description: 'We continuously push boundaries to deliver the most advanced workforce intelligence platform available.',
    },
    {
      icon: <Code />,
      title: 'Open & Transparent',
      description: 'We believe in transparency, open communication, and building trust with our users and community.',
    },
  ];

  const stats = [
    { value: '2024', label: 'Founded' },
    { value: '10K+', label: 'Analyses Run' },
    { value: '500+', label: 'Companies' },
    { value: '98%', label: 'Satisfaction' },
  ];

  const technologies = [
    'Python',
    'FastAPI',
    'React',
    'React Native',
    'Material-UI',
    'SQLAlchemy',
    'OpenAI',
    'NLP',
    'Machine Learning',
    'PostgreSQL',
    'Docker',
    'AWS',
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
                label="About Us"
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
                Building the Future of Work
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ maxWidth: 700, mx: 'auto', lineHeight: 1.7 }}
              >
                HiddenImpact™ was born from a simple observation: the most valuable work often goes unrecognized.
              </Typography>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* Mission Section */}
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
              Our Mission
            </Typography>
            <Typography variant="h2" sx={{ mt: 1, mb: 3, fontWeight: 700 }}>
              Surface Invisible Work
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8 }}>
              We're on a mission to transform how organizations recognize and develop talent. Traditional performance reviews miss 85% of critical contributions—mentoring, documentation, cross-team collaboration, and knowledge sharing.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.8 }}>
              HiddenImpact™ uses AI to automatically surface these invisible contributions, helping companies identify future leaders, reduce turnover, and build cultures of recognition.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
              We believe every contribution matters, and we're committed to making sure no valuable work goes unnoticed.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                background: theme.palette.gradient.premium,
                borderRadius: 4,
                p: 4,
                color: 'white',
              }}
            >
              <Grid container spacing={3}>
                {stats.map((stat, index) => (
                  <Grid item xs={6} key={index}>
                    <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      {stat.label}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Values Section */}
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
              Our Values
            </Typography>
            <Typography variant="h2" sx={{ mt: 1, mb: 2, fontWeight: 700 }}>
              What Drives Us
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} key={index}>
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
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: theme.shadows[8],
                        transform: 'translateY(-4px)',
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
                          color: 'white',
                        }}
                      >
                        {value.icon}
                      </Box>
                      <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                        {value.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {value.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Creator Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="overline"
            sx={{
              color: theme.palette.primary.main,
              fontWeight: 600,
              fontSize: '0.875rem',
            }}
          >
            Creator
          </Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 2, fontWeight: 700 }}>
            Meet the Creator
          </Typography>
        </Box>

        <Card
          sx={{
            maxWidth: 800,
            mx: 'auto',
            background: theme.palette.mode === 'light'
              ? 'white'
              : theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          <CardContent sx={{ p: { xs: 4, md: 6 } }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 4, alignItems: 'center' }}>
              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  background: theme.palette.gradient.premium,
                  fontSize: '3rem',
                  fontWeight: 700,
                }}
              >
                RS
              </Avatar>
              <Box sx={{ flex: 1, textAlign: { xs: 'center', sm: 'left' } }}>
                <Typography variant="h4" sx={{ mb: 1, fontWeight: 700 }}>
                  Rajan Singh
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                  Founder & Creator
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
                  Rajan is a software engineer passionate about using AI to solve real-world problems. 
                  HiddenImpact™ was built to address the invisible work crisis he witnessed throughout his career, 
                  where talented individuals were overlooked because their contributions didn't fit traditional metrics.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', sm: 'flex-start' } }}>
                  <Link
                    href="https://github.com/rajansingh"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: theme.palette.text.primary,
                      '&:hover': { color: theme.palette.primary.main },
                    }}
                  >
                    <GitHub />
                  </Link>
                  <Link
                    href="https://linkedin.com/in/rajansingh"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: theme.palette.text.primary,
                      '&:hover': { color: theme.palette.primary.main },
                    }}
                  >
                    <LinkedIn />
                  </Link>
                  <Link
                    href="mailto:rajan@hiddenimpact.com"
                    sx={{
                      color: theme.palette.text.primary,
                      '&:hover': { color: theme.palette.primary.main },
                    }}
                  >
                    <Email />
                  </Link>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Container>

      {/* Technology Stack */}
      <Box
        sx={{
          background: theme.palette.mode === 'light'
            ? theme.palette.background.paper
            : theme.palette.background.default,
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="overline"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
                fontSize: '0.875rem',
              }}
            >
              Technology
            </Typography>
            <Typography variant="h2" sx={{ mt: 1, mb: 2, fontWeight: 700 }}>
              Built with Modern Tech
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Powered by IBM BOB and built with cutting-edge technologies
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Chip
                  label={tech}
                  sx={{
                    backgroundColor: theme.palette.primary.main + '15',
                    color: theme.palette.primary.main,
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    px: 2,
                    py: 2.5,
                  }}
                />
              </motion.div>
            ))}
          </Box>

          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Powered by IBM BOB
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              HiddenImpact™ was built with the assistance of IBM BOB (watsonx Code Assistant), 
              demonstrating the power of AI-assisted development in creating innovative solutions.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Contact CTA */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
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
            Let's Connect
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
            Have questions or want to learn more? We'd love to hear from you.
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
            Get in Touch
          </motion.button>
        </Box>
      </Container>
    </Box>
  );
};

export default About;

// Made with Bob
