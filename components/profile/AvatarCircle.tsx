import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Radius, Typography } from '../../constants/colors';
import { useThemeColors } from '../../hooks/useTheme';

interface AvatarCircleProps {
  name: string;
  onEdit?: () => void;
}

export const AvatarCircle = ({ name, onEdit }: AvatarCircleProps) => {
  const initial = name ? name.charAt(0).toUpperCase() : 'U';
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <Text style={styles.initial}>{initial}</Text>
      </View>
      {onEdit && (
        <TouchableOpacity style={styles.editButton} onPress={onEdit}>
          <Ionicons name="pencil" size={16} color={colors.background} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    position: 'relative',
    alignSelf: 'center',
    marginBottom: 16,
  },
  circle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: colors.surfaceElevated,
  },
  initial: {
    ...Typography.h1,
    color: colors.background,
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.surfaceElevated,
  },
});
