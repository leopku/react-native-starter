import React, { useEffect, useRef } from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet, Animated, Easing } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, fonts } from '../../styles';
import { connect } from 'react-redux';

function SplashView({ navigation, user }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 6, useNativeDriver: true }),
    ]).start();

    const t = setTimeout(() => {
      // Navigate to the correct next screen
      if (user && user.onboardingCompleted) {
        navigation.replace('VisiVocab');
        return;
      }
      if (!user || !user.introSeen) {
        navigation.replace('Onboarding1');
        return;
      }
      if (!user.cameraEnabled) {
        navigation.replace('Onboarding2');
        return;
      }
      if (!user.languagesChosen) {
        navigation.replace('Onboarding3');
        return;
      }
      navigation.replace('Onboarding4');
    }, 1000);
    return () => clearTimeout(t);
  }, [navigation, user]);

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View style={[styles.center, { opacity, transform: [{ scale }] }]}>
        <Image
          source={require('../../../assets/images/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>VisiVocab</Text>
        <ActivityIndicator size="small" color={colors.white} style={{ marginTop: 12 }} />
      </Animated.View>
    </LinearGradient>
  );
}

export default connect((state) => ({ user: state.user }))(SplashView);

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 96, height: 96, opacity: 0.95 },
  title: {
    marginTop: 10,
    color: colors.white,
    fontFamily: fonts.primaryBold || fonts.primaryRegular,
    fontSize: 24,
    letterSpacing: 0.5,
  },
});
