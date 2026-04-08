const DarkTheme = {
  background:       '#0D0D0D',
  surface:          '#1A1A1A',
  surfaceElevated:  '#242424',
  surfaceBorder:    '#2A2A2A',

  primary:          '#F5C518',   
  primaryDark:      '#D4A800',
  primaryLight:     '#FFD740',

  textPrimary:      '#FFFFFF',
  textSecondary:    '#888888',
  textMuted:        '#555555',

  success:          '#2ECC71',
  danger:           '#E74C3C',
  warning:          '#F39C12',
  info:             '#3498DB',

  cardGradientStart: '#1A3C2E',
  cardGradientEnd:   '#0FA87E',

  tabActive:        '#F5C518',
  tabInactive:      '#555555',

  categoryFood:       '#FF6B35',
  categoryTravel:     '#4A90D9',
  categoryShopping:   '#9B59B6',
  categoryHealth:     '#2ECC71',
  categoryEntertain:  '#F39C12',
  categoryBills:      '#E74C3C',
  categorySalary:     '#27AE60',
  categoryInvest:     '#3498DB',
};

const LightTheme = {
  ...DarkTheme,
  background:       '#F5F5F5',
  surface:          '#FFFFFF',
  surfaceElevated:  '#F0F0F0',
  surfaceBorder:    '#E0E0E0',

  textPrimary:      '#111111',
  textSecondary:    '#666666',
  textMuted:        '#999999',

  // Slightly darker tab inactive for contrast
  tabInactive:      '#888888',
};

export const Colors = {
  dark: DarkTheme,
  light: LightTheme,
  
  // Legacy mappings mapping directly to DarkTheme strictly to avoid 
  // immediately crashing components that haven't been dynamically refactored yet:
  ...DarkTheme
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const Typography = {
  h1:   { fontSize: 32, fontWeight: '700' as const },
  h2:   { fontSize: 24, fontWeight: '700' as const },
  h3:   { fontSize: 20, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  sm:   { fontSize: 14, fontWeight: '400' as const },
  xs:   { fontSize: 12, fontWeight: '400' as const },
};
