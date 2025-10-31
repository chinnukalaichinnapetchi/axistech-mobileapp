/**
 * @format
 */
// Ensure `window`/`self` symbols exist and point to the global object
if (typeof global.window === 'undefined') {
  global.window = global;
}
if (typeof global.self === 'undefined') {
  global.self = global;
}
import 'react-native-gesture-handler';
import 'react-native-reanimated';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
