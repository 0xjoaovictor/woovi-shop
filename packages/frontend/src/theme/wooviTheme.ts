export const wooviTheme = {
  colors: {
    primary: '#00D69D', // Woovi PIX Green
    secondary: '#133A70', // Dark Blue
    text: {
      primary: '#133A70', // Dark blue for main text
      secondary: '#666666', // Gray for secondary text
      light: '#999999', // Light gray for hints
      inverse: '#FFFFFF', // White text on dark backgrounds
    },
    status: {
      success: '#00D69D', // Payment success (PIX green)
      pending: '#FFA500', // Payment pending (Orange)
      error: '#FF4444', // Payment failed/error (Red)
      info: '#133A70', // Information states (Blue)
      warning: '#FFB020', // Warning states (Yellow)
    },
    hover: {
      primary: '#00B88C', // Darker green for hover states
      secondary: '#0F2C54', // Darker blue for hover states
    },
    border: {
      light: '#E5E5E5',
      medium: '#CCCCCC',
      dark: '#999999',
    },
    background: {
      white: '#FFFFFF',
      light: '#F8F9FA',
      gray: '#F0F0F0',
      dark: '#133A70',
    },
  },
  gradients: {
    main: 'linear-gradient(135deg, #00D69D 0%, #133A70 100%)',
    light: 'linear-gradient(135deg, #00D69D 0%, #00E5A8 100%)',
    primaryHover: 'linear-gradient(135deg, #00B88C 0%, #0F2C54 100%)',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    round: '50%',
  },
  fontSize: {
    xs: '12px',
    sm: '14px',
    md: '16px',
    lg: '18px',
    xl: '24px',
    xxl: '32px',
    xxxl: '48px',
  },
  fontWeight: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px rgba(0, 0, 0, 0.15)',
  },
  transitions: {
    fast: '150ms ease',
    normal: '300ms ease',
    slow: '500ms ease',
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1280px',
  },
};

export type WooviTheme = typeof wooviTheme;

export default wooviTheme;
