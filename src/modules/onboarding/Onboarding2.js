import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Text } from '../../components/StyledText';
import Button from '../../components/Button';
import { connect } from 'react-redux';
import { setOnboardingData } from '../user/UserState';

function Onboarding2({ navigation, dispatch }) {
  return (
  <LinearGradient colors={["#FBF1E6", "#F7E7D6"]} style={styles.container}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text size={32} bold>Enable camera access</Text>
        <Text size={14} style={{ marginTop: 12, opacity: 0.7, textAlign: 'center', paddingHorizontal: 20 }}>
          To translate what you see, the camera will be used to identify objects
        </Text>
        <View style={{ height: 24 }} />
        <View style={styles.cameraCircle}>
          <View style={styles.cameraIcon}>
            <Text style={{ fontSize: 24 }}>📷</Text>
          </View>
        </View>
      </View>
      <View style={{ padding: 24 }}>
        <Button
          rounded
          large
          onPress={() => {
            // Store that user enabled camera (simulated)
            dispatch(setOnboardingData({ cameraEnabled: true }));
            navigation.navigate('Onboarding3');
          }}
          bgColor="#F18D4B"
          textColor="#fff"
        >
          <Text white>Enable camera</Text>
        </Button>
      </View>
    </LinearGradient>
  );
}

export default connect()(Onboarding2);

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40 },
  cameraCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'white',
    borderWidth: 3,
    borderColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
