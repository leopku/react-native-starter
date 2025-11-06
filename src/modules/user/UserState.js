// Simple persisted user state for onboarding data
import { Platform } from 'react-native';

// Actions
export const SET_ONBOARDING_DATA = 'user/SET_ONBOARDING_DATA';

// Initial state
const initialState = {
  cameraEnabled: false,
  sourceLang: 'English',
  targetLang: 'Spanish',
  introSeen: false,
  languagesChosen: false,
  onboardingCompleted: false,
  completedAt: null,
  device: Platform.OS,
};

// Reducer
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case SET_ONBOARDING_DATA:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

// Action creators
export const setOnboardingData = (payload) => ({ type: SET_ONBOARDING_DATA, payload });
