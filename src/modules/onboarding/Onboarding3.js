import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Text } from '../../components/StyledText';
import Button from '../../components/Button';
import { connect } from 'react-redux';
import { setOnboardingData } from '../user/UserState';

function Onboarding3({ navigation, dispatch }) {
  const [source, setSource] = useState('English');
  const [target, setTarget] = useState('Spanish');
  return (
  <LinearGradient colors={["#FBF1E6", "#F7E7D6"]} style={styles.container}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text size={32} bold>Select your languages</Text>
        <View style={{ height: 32 }} />
        <TouchableOpacity onPress={() => setSource(source === 'English' ? 'French' : 'English')} style={[styles.pill, source === 'English' ? styles.pillActive : null]}>
          <Text size={16}>Your language</Text>
          <Text size={16} style={{ marginLeft: 'auto' }}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setTarget(target === 'Spanish' ? 'German' : 'Spanish')} style={[styles.pill, target === 'Spanish' ? styles.pillActive : null]}>
          <Text size={16}>Target language</Text>
          <Text size={16} style={{ marginLeft: 'auto' }}>›</Text>
        </TouchableOpacity>
      </View>
      <View style={{ padding: 24 }}>
        <Button rounded bgColor="#F18D4B" onPress={() => {
          dispatch(setOnboardingData({ sourceLang: source, targetLang: target, languagesChosen: true }));
          navigation.navigate('Onboarding4');
        }}>
          <Text white>Continue</Text>
        </Button>
      </View>
    </LinearGradient>
  );
}

export default connect()(Onboarding3);

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40 },
  pill: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 25,
    marginVertical: 8,
    width: '85%',
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pillActive: {
    borderWidth: 2,
    borderColor: '#F18D4B',
  }
});
