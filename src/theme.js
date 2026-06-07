import { createTheme } from '@mui/material/styles';

// Premium color palette inspired by Stripe, Linear, Vercel
const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // Light mode
          primary: {
            main: '#2563EB', // Blue 600
            light: '#3B82F6', // Blue 500
            dark: '#1E40AF', // Blue 700
            contrastText: '#FFFFFF',
          },
          secondary: {
            main: '#8B5CF6', // Violet 500
            light: '#A78BFA', // Violet 400
            dark: '#7C3AED', // Violet 600
            contrastText: '#FFFFFF',
          },
          success: {
            main: '#10B981', // Emerald 500
            light: '#34D399', // Emerald 400
            dark: '#059669', // Emerald 600
          },
          warning: {
            main: '#F59E0B', // Amber 500
            light: '#FBBF24', // Amber 400
            dark: '#D97706', // Amber 600
          },
          error: {
            main: '#EF4444', // Red 500
            light: '#F87171', // Red 400
            dark: '#DC2626', // Red 600
          },
          background: {
            default: '#FFFFFF',
            paper: '#F9FAFB', // Gray 50
            elevated: '#FFFFFF',
          },
          text: {
            primary: '#111827', // Gray 900
            secondary: '#6B7280', // Gray 500
            disabled: '#9CA3AF', // Gray 400
          },
          divider: '#E5E7EB', // Gray 200
          gradient: {
            primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            success: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            premium: 'linear-gradient(135deg, #2563EB 0%, #8B5CF6 100%)',
          },
        }
      : {
          // Dark mode
          primary: {
            main: '#3B82F6', // Blue 500
            light: '#60A5FA', // Blue 400
            dark: '#2563EB', // Blue 600
            contrastText: '#FFFFFF',
          },
          secondary: {
            main: '#A78BFA', // Violet 400
            light: '#C4B5FD', // Violet 300
            dark: '#8B5CF6', // Violet 500
            contrastText: '#FFFFFF',
          },
          success: {
            main: '#34D399', // Emerald 400
            light: '#6EE7B7', // Emerald 300
            dark: '#10B981', // Emerald 500
          },
          warning: {
            main: '#FBBF24', // Amber 400
            light: '#FCD34D', // Amber 300
            dark: '#F59E0B', // Amber 500
          },
          error: {
            main: '#F87171', // Red 400
            light: '#FCA5A5', // Red 300
            dark: '#EF4444', // Red 500
          },
          background: {
            default: '#0F172A', // Slate 900
            paper: '#1E293B', // Slate 800
            elevated: '#334155', // Slate 700
          },
          text: {
            primary: '#F1F5F9', // Slate 100
            secondary: '#94A3B8', // Slate 400
            disabled: '#64748B', // Slate 500
          },
          divider: '#334155', // Slate 700
          gradient: {
            primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            success: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            premium: 'linear-gradient(135deg, #3B82F6 0%, #A78BFA 100%)',
          },
        }),
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    // Display styles
    h1: {
      fontSize: '4.5rem', // 72px
      fontWeight: 800,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '3.75rem', // 60px
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontSize: '3rem', // 48px
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
    },
    h4: {
      fontSize: '2.25rem', // 36px
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
    },
    h5: {
      fontSize: '1.875rem', // 30px
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: '1.5rem', // 24px
      fontWeight: 600,
      lineHeight: 1.4,
    },
    subtitle1: {
      fontSize: '1.25rem', // 20px
      fontWeight: 500,
      lineHeight: 1.6,
    },
    subtitle2: {
      fontSize: '1.125rem', // 18px
      fontWeight: 500,
      lineHeight: 1.6,
    },
    body1: {
      fontSize: '1rem', // 16px
      fontWeight: 400,
      lineHeight: 1.7,
    },
    body2: {
      fontSize: '0.875rem', // 14px
      fontWeight: 400,
      lineHeight: 1.6,
    },
    button: {
      fontSize: '0.875rem',
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
    caption: {
      fontSize: '0.75rem', // 12px
      fontWeight: 400,
      lineHeight: 1.5,
    },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      lineHeight: 2,
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0px 2px 4px rgba(0, 0, 0, 0.05)',
    '0px 4px 8px rgba(0, 0, 0, 0.08)',
    '0px 8px 16px rgba(0, 0, 0, 0.1)',
    '0px 12px 24px rgba(0, 0, 0, 0.12)',
    '0px 16px 32px rgba(0, 0, 0, 0.14)',
    '0px 20px 40px rgba(0, 0, 0, 0.16)',
    '0px 24px 48px rgba(0, 0, 0, 0.18)',
    '0px 28px 56px rgba(0, 0, 0, 0.2)',
    '0px 32px 64px rgba(0, 0, 0, 0.22)',
    '0px 36px 72px rgba(0, 0, 0, 0.24)',
    '0px 40px 80px rgba(0, 0, 0, 0.26)',
    '0px 44px 88px rgba(0, 0, 0, 0.28)',
    '0px 48px 96px rgba(0, 0, 0, 0.3)',
    '0px 52px 104px rgba(0, 0, 0, 0.32)',
    '0px 56px 112px rgba(0, 0, 0, 0.34)',
    '0px 60px 120px rgba(0, 0, 0, 0.36)',
    '0px 64px 128px rgba(0, 0, 0, 0.38)',
    '0px 68px 136px rgba(0, 0, 0, 0.4)',
    '0px 72px 144px rgba(0, 0, 0, 0.42)',
    '0px 76px 152px rgba(0, 0, 0, 0.44)',
    '0px 80px 160px rgba(0, 0, 0, 0.46)',
    '0px 84px 168px rgba(0, 0, 0, 0.48)',
    '0px 88px 176px rgba(0, 0, 0, 0.5)',
    '0px 92px 184px rgba(0, 0, 0, 0.52)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          fontSize: '0.9375rem',
          fontWeight: 600,
          textTransform: 'none',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)',
          },
        },
        sizeLarge: {
          padding: '14px 32px',
          fontSize: '1rem',
        },
        sizeSmall: {
          padding: '6px 16px',
          fontSize: '0.875rem',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: mode === 'light' 
            ? '0px 4px 20px rgba(0, 0, 0, 0.08)'
            : '0px 4px 20px rgba(0, 0, 0, 0.3)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: `1px solid ${mode === 'light' ? '#E5E7EB' : '#334155'}`,
        },
      },
    },
  },
});

export const createAppTheme = (mode) => createTheme(getDesignTokens(mode));

// Made with Bob