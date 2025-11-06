import { compose, withState } from 'recompose';
import { connect } from 'react-redux';
import { setOnboardingData } from '../user/UserState';

import HomeScreen from './HomeView';

export default compose(
  withState('isExtended', 'setIsExtended', false),
  connect(
    null,
    (dispatch) => ({
      resetOnboarding: () =>
        dispatch(setOnboardingData({ onboardingCompleted: false, completedAt: null })),
    }),
  ),
)(HomeScreen);
