import React from 'react';
import NavigationScreen from './scr/navigation/NavigationScreen';
import { Provider } from 'react-redux';
import { store, persistor } from './scr/redux/reducers/store';
import { PersistGate } from 'redux-persist/integration/react';

const App = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <NavigationScreen />
    </PersistGate>
  </Provider>
);

export default App;
