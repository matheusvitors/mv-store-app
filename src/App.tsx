/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { InstalledApps } from 'react-native-launcher-kit';
import { AppDetail } from 'react-native-launcher-kit/typescript/Interfaces/InstalledApps';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

export function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const [apps, setApps] = useState<AppDetail[]>();

  useEffect(() => {
    getApps()
  }, [])

  const getApps = async () => {
    const apps = await InstalledApps.getApps({
      includeAccentColor: true,
      includeVersion: true,
    });
    setApps(apps);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View>
        <ScrollView>
        {apps &&
          apps.map(app => (
            <View key={app.packageName}  style={[styles.container]}>
              <Image
              width={30}
              height={30}
                source={{ uri: `${app.icon}` }}
              />
              <Text style={{ color: 'white'}}>{app.label}</Text>
              <Text style={{ color: 'white'}}>{app.packageName}</Text>
              <Text style={{ color: 'white'}}>{app.version}</Text>
              <Text style={{ color: 'white'}}>{app.accentColor}</Text>
              <View style={{ width: '100%', height: 10, backgroundColor: app.accentColor }} />
            </View>
          ))}
      </ScrollView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
