import { Box, Container, Typography, Grid, Card, CardContent, Chip, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import {
  AutoAwesome,
  Analytics,
  Speed,
  Security,
  CloudUpload,
  Assessment,
  Group,
  TrendingUp,
  Insights,
  VerifiedUser,
  IntegrationInstructions,
  Dashboard,
} from '@mui/icons-material';

const Features = () => {
  const theme = useTheme();

  const featureCategories = [
    {
      category: 'Core Analysis',
      description: 'Powerful AI-driven analysis of invisible work contributions',
      features: [
        {
          icon: <AutoAwesome />,
          title: 'AI-Powered Detection',
          description: 'Advanced NLP automatically identifies mentoring, documentation, knowledge sharing, and cross-team collaboration from work artifacts.',
          tags: ['NLP', 'Machine Learning', 'Pattern Recognition'],
        },
        {
          icon: <Analytics />,
          title: 'Hidden Hero Scoring',
          description: 'Proprietary algorithm calculates composite scores based on impact and recognition gap to identify undervalued high performers.',
          tags: ['Scoring Algorithm', 'Impact Analysis', 'Recognition Gap'],
        },
        {
          icon: <Assessment />,
          title: 'Multi-Dimensional Analysis',
          description: 'Analyzes 8 categories of invisible work: mentoring, knowledge sharing, documentation, incident support, meetings, collaboration, process improvement, and administrative work.',
          tags: ['8 Categories', 'Comprehensive', 'Detailed Insights'],
        },
        {
          icon: <Insights />,
          title: 'Impact Quantification',
          description: 'Measures business impact of invisible work with clear metrics and ROI calculations for leadership decisions.',
          tags: ['ROI', 'Business Impact', 'Metrics'],
        },
      ],
    },
    {
      category: 'Data & Integration',
      description: 'Seamless integration with your existing tools and workflows',
      features: [
        {
          icon: <CloudUpload />,
          title: 'Multi-Format Support',
          description: 'Upload and analyze text files, CSVs, PDFs, and DOCX documents. Support for Slack exports, email archives, and code repositories.',
          tags: ['TXT', 'CSV', 'PDF', 'DOCX'],
        },
        {
          icon: <IntegrationInstructions />,
          title: 'API Integration',
          description: 'RESTful API for seamless integration with HRIS, performance management systems, and custom workflows.',
          tags: ['REST API', 'Webhooks', 'Custom Integration'],
        },
        {
          icon: <Speed />,
          title: 'Real-Time Processing',
          description: 'Instant analysis with results in under 10 seconds. Batch processing for large datasets with progress tracking.',
          tags: ['Fast', 'Scalable', 'Efficient'],
        },
        {
          icon: <Dashboard />,
          title: 'Executive Dashboard',
          description: 'Beautiful, intuitive dashboard with KPIs, trends, and actionable insights for leadership teams.',
          tags: ['Visualization', 'KPIs', 'Reporting'],
        },
      ],
    },
    {
      category: 'Team Intelligence',
      description: 'Comprehensive team analysis and comparison capabilities',
      features: [
        {
          icon: <Group />,
          title: 'Team Comparison',
          description: 'Compare multiple employees side-by-side with detailed breakdowns, leaderboards, and team-level insights.',
          tags: ['Multi-Employee', 'Benchmarking', 'Leaderboards'],
        },
        {
          icon: <TrendingUp />,
          title: 'Trend Analysis',
          description: 'Track invisible work patterns over time to identify emerging leaders and changing team dynamics.',
          tags: ['Historical Data', 'Trends', 'Forecasting'],
        },
        {
          icon: <VerifiedUser />,
          title: 'Validation Workflow',
          description: 'Built-in approval system for managers to validate AI findings and add context to analysis results.',
          tags: ['Approval', 'Validation', 'Manager Input'],
        },
        {
          icon: <Assessment />,
          title: 'Performance Insights',
          description: 'Detailed performance summaries with strengths, areas for growth, and development recommendations.',
          tags: ['Performance', 'Development', 'Recommendations'],
        },
      ],
    },
    {
      category: 'Security & Compliance',
      description: 'Enterprise-grade security and privacy protection',
      features: [
        {
          icon: <Security />,
          title: 'Bank-Level Encryption',
          description: 'AES-256 encryption at rest and TLS 1.3 in transit. Zero-knowledge architecture ensures your data stays private.',
          tags: ['AES-256', 'TLS 1.3', 'Zero-Knowledge'],
        },
        {
          icon: <VerifiedUser />,
          title: 'SOC 2 Compliant',
          description: 'Full SOC 2 Type II certification with annual audits. GDPR, CCPA, and HIPAA compliant data handling.',
          tags: ['SOC 2', 'GDPR', 'CCPA'],
        },
        {
          icon: <Security />,
          title: 'Role-Based Access',
          description: 'Granular permissions and role-based access control. Audit logs for all data access and modifications.',
          tags: ['RBAC', 'Audit Logs', 'Permissions'],
        },
        {
          icon: <CloudUpload />,
          title: 'Data Residency',
          description: 'Choose your data location with regional hosting options. On-premise deployment available for enterprise.',
          tags: ['Regional', 'On-Premise', 'Flexible'],
        },
      ],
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
                label="Full Feature Set"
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
                Powerful Features for Modern Teams
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ maxWidth: 700, mx: 'auto', lineHeight: 1.7 }}
              >
                Everything you need to surface invisible work, recognize hidden value, and develop future leaders.
              </Typography>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* Feature Categories */}
      {featureCategories.map((category, categoryIndex) => (
        <Box
          key={categoryIndex}
          sx={{
            py: { xs: 6, md: 10 },
            background: categoryIndex % 2 === 0
              ? 'transparent'
              : theme.palette.mode === 'light'
              ? theme.palette.background.paper
              : theme.palette.background.default,
          }}
        >
          <Container maxWidth="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Box sx={{ textAlign: 'center', mb: 6 }}>
                <Typography
                  variant="overline"
                  sx={{
                    color: theme.palette.primary.main,
                    fontWeight: 600,
                    fontSize: '0.875rem',
                  }}
                >
                  {category.category}
                </Typography>
                <Typography variant="h3" sx={{ mt: 1, mb: 2, fontWeight: 700 }}>
                  {category.category}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ maxWidth: 600, mx: 'auto' }}
                >
                  {category.description}
                </Typography>
              </Box>

              <Grid container spacing={4}>
                {category.features.map((feature, featureIndex) => (
                  <Grid item xs={12} md={6} key={featureIndex}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: featureIndex * 0.1 }}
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
                            borderColor: theme.palette.primary.main,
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
                            {feature.icon}
                          </Box>
                          <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                            {feature.title}
                          </Typography>
                          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                            {feature.description}
                          </Typography>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {feature.tags.map((tag, tagIndex) => (
                              <Chip
                                key={tagIndex}
                                label={tag}
                                size="small"
                                sx={{
                                  backgroundColor: theme.palette.primary.main + '15',
                                  color: theme.palette.primary.main,
                                  fontWeight: 500,
                                }}
                              />
                            ))}
                          </Box>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Container>
        </Box>
      ))}

      {/* CTA Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box
          sx={{
            background: theme.palette.gradient.premium,
            borderRadius: 4,
            p: { xs: 4, md: 8 },
            textAlign: 'center',
            color: 'white',
          }}
        >
          <Typography variant="h2" sx={{ mb: 2, fontWeight: 700 }}>
            Ready to Transform Your Team?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
            Start identifying hidden heroes and building a culture of recognition today.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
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
              Start Free Trial
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'transparent',
                color: 'white',
                border: '2px solid white',
                padding: '14px 32px',
                fontSize: '1.125rem',
                fontWeight: 600,
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              Schedule Demo
            </motion.button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Features;

// Made with Bob
