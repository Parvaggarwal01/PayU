import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../../constants/colors';
import { useThemeColors } from '../../hooks/useTheme';

interface TopBarProps {
  title?: string;
  leftIcon?: string;
  rightIcon?: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
}

export const TopBar = ({ leftIcon, rightIcon, title, onLeftPress, onRightPress }: TopBarProps) => {
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {leftIcon ? (
          <TouchableOpacity style={styles.iconBtn} onPress={onLeftPress}>
            <Ionicons name={leftIcon as any} size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        ) : (
          <View style={styles.logoContainer}>
            <Ionicons name="wallet" size={20} color={colors.primary} />
          </View>
        )}
      </View>
      <View style={styles.center}>
        {title && <Text style={styles.title}>{title}</Text>}
      </View>
      <View style={styles.right}>
        {rightIcon && (
          <TouchableOpacity style={styles.iconBtn} onPress={onRightPress}>
            <Ionicons name={rightIcon as any} size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    height: 60,
    backgroundColor: colors.background,
  },
  left: {
    flex: 1,
    alignItems: 'flex-start',
  },
  center: {
    flex: 45,
    alignItems: 'center',
    justifyContent: 'center'
  },
  right: {
    flex: 1,
    alignItems: 'flex-end',
  },
  logoContainer: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.primary + '20', 
  },
  title: {
    ...Typography.h3,
    color: colors.textPrimary,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceElevated,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
