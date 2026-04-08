import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Radius, Spacing, Typography } from '../../constants/colors';

interface BankCardProps {
  cardNumber: string;
  holderName: string;
  expiry: string;
  bankName: string;
  onPress?: () => void;
}

export const BankCard = ({ cardNumber, holderName, expiry, bankName, onPress }: BankCardProps) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <LinearGradient
        colors={[Colors.cardGradientStart, Colors.cardGradientEnd]}
        style={styles.card}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.topRow}>
          <Text style={styles.bankName}>{bankName}</Text>
          <Text style={styles.visa}>VISA</Text>
        </View>
        
        <View style={styles.chip} />
        
        <Text style={styles.cardNumber}>{cardNumber}</Text>
        
        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.label}>CARD HOLDER</Text>
            <Text style={styles.value}>{holderName}</Text>
          </View>
          <View>
            <Text style={styles.label}>VALID THRU</Text>
            <Text style={styles.value}>{expiry}</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 200,
    borderRadius: 20,
    padding: Spacing.lg,
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bankName: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  visa: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '900',
    fontStyle: 'italic',
  },
  chip: {
    width: 40,
    height: 30,
    backgroundColor: '#FFE082',
    borderRadius: 6,
    opacity: 0.8,
  },
  cardNumber: {
    color: '#FFF',
    fontSize: 22,
    letterSpacing: 4,
    fontFamily: 'monospace',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    marginBottom: 4,
  },
  value: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
