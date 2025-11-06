import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Text } from '../../components/StyledText';
import { colors } from '../../styles';
import Button from '../../components/Button';
import { connect } from 'react-redux';
import { setOnboardingData } from '../user/UserState';

function Onboarding1({ navigation, dispatch }) {
  return (
    <LinearGradient colors={["#F9A15B", "#F58220"]} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.titleBlock}>
          <Text white size={48} bold>See it</Text>
          <Text white size={48} bold>Snap it</Text>
          <Text white size={48} bold>Learn it</Text>
        </View>

        <View style={styles.chipsArea}>
          <View style={styles.itemRow}>
            <View style={styles.itemContainer}>
              <View style={styles.itemImage}><Text style={styles.emoji}>🍔</Text></View>
              <View style={styles.sticker}><Text white bold size={12}>Hamburger</Text></View>
            </View>
            <View style={[styles.itemContainer, { marginTop: 20 }]}>
              <View style={styles.itemImage}><Text style={styles.emoji}>🏺</Text></View>
              <View style={styles.sticker}><Text white bold size={12}>Vase</Text></View>
            </View>
          </View>
          <View style={styles.itemRow}>
            <View style={styles.itemContainer}>
              <View style={styles.itemImage}><Text style={styles.emoji}>🍞</Text></View>
              <View style={styles.sticker}><Text white bold size={12}>Bread</Text></View>
            </View>
            <View style={[styles.itemContainer, { marginTop: 20 }]}>
              <View style={styles.itemImage}><Text style={styles.emoji}>🥖</Text></View>
              <View style={styles.sticker}><Text white bold size={12}>Brot</Text></View>
            </View>
          </View>
        </View>

        <View style={styles.ctaBlock}>
          <Button rounded bgColor="#FFFFFF" textColor="#E46818" onPress={() => { dispatch(setOnboardingData({ introSeen: true })); navigation.navigate('Onboarding2'); }}>
            <Text style={{ color: '#E46818', fontSize: 16, fontWeight: '700' }}>Start translating</Text>
          </Button>
          <TouchableOpacity
            style={{ marginTop: 14, alignItems: 'center' }}
            onPress={() => {
              dispatch(setOnboardingData({ onboardingCompleted: true, introSeen: true, languagesChosen: true, completedAt: Date.now() }));
              navigation.replace('VisiVocab');
            }}
          >
            <Text white>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

export default connect()(Onboarding1);

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingTop: 40, paddingHorizontal: 24 },
  titleBlock: { marginTop: 8 },
  chipsArea: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 40,
  },
  itemRow: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  itemImage: {
    fontSize: 40,
    marginBottom: 8,
  },
  emoji: {
    fontSize: 40,
  },
  ctaBlock: { paddingBottom: 20 },
  sticker: {
    backgroundColor: 'rgba(0,0,0,0.9)',
    borderRadius: 18,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
});
