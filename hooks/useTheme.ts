import { useColorScheme } from 'react-native';
import { Colors } from '../constants/colors';

export const useThemeColors = () => {
  const scheme = useColorScheme();
  
  // Enforce explicitly toggled return
  return {
    colors: scheme === 'light' ? Colors.light : Colors.dark,
    isDark: scheme !== 'light'
  };
};
