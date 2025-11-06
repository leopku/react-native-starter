import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Text } from '../../components/StyledText';
import { connect } from 'react-redux';
import { setOnboardingData } from '../user/UserState';

function Onboarding4({ navigation, dispatch }) {
  return (
    <LinearGradient colors={["#FFF2E6", "#FFF6ED"]} style={styles.container}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text size={28} bold>SpeakLens</Text>
        <Text size={14} style={{ opacity: 0.7, marginTop: 6 }}>/læmp/</Text>
        <View style={{ height: 40 }} />
        <View style={styles.lightbulb}>💡</View>
        <View style={{ height: 40 }} />
        <View style={styles.micCircle}>
          <Text style={{ fontSize: 16 }}>🎙</Text>
        </View>
        <View style={{ height: 8 }} />
        <Text size={14} style={{ opacity: 0.7 }}>Hold to speak</Text>
        <View style={{ height: 40 }} />
        <View style={styles.statsRow}>
          <Text size={24} bold>95</Text>
          <View style={styles.iconButton}>
            <Text>🔄</Text>
          </View>
          <View style={styles.iconButton}>
            <Text>✓</Text>
          </View>
        </View>
      </View>
      <View style={{ padding: 24 }}>
        <TouchableOpacity
          onPress={() => {
            dispatch(setOnboardingData({ onboardingCompleted: true, completedAt: Date.now() }));
            navigation.replace('VisiVocab');
          }}
          style={{ alignItems: 'center' }}
        >
          <Text>Done</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

export default connect()(Onboarding4);

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40 },
  lightbulb: {
    fontSize: 80,
    opacity: 0.9,
  },
  micCircle: { 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#D4A574',
    borderWidth: 2,
    borderColor: '#B8956A',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
