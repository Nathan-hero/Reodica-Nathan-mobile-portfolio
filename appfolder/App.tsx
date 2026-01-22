import React, { useState, useEffect } from 'react';
import { 
  FlatList, 
  Linking, 
  SafeAreaView, 
  StatusBar,
  ActivityIndicator,
  View,
} from 'react-native';
import { styles } from './src/global';
import { PROJECTS, theme } from './src/data';
import { renderProjectItem } from './src/pages/ProjectCard';
import { ListHeader } from './src/pages/Header';
import { ListFooter } from './src/pages/Footer';
import { useFonts } from 'expo-font';

export default function App(): React.JSX.Element {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const currentTheme = isDarkMode ? theme.dark : theme.light;
  const [fontsLoaded, fontError] = useFonts({
    'Cabal-w5j3': require('./assets/fonts/Cabal-w5j3.ttf'),
    'CabalBold-78yP': require('./assets/fonts/CabalBold-78yP.ttf'),
  });

  // Helper to handle link opening
  const handleLink = (url: string): void => {
    Linking.openURL(url).catch((err) => console.error("Couldn't load page", err));
  };

  // Don't render until fonts are loaded
  if (!fontsLoaded && !fontError) {
    return (
      <View style={[styles.container, { backgroundColor: currentTheme.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={currentTheme.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentTheme.background }]}>
      
      <FlatList
        data={PROJECTS}
        keyExtractor={(item) => item.id}
        renderItem={(item) => renderProjectItem(item, currentTheme)}
        ListHeaderComponent={
          <ListHeader 
            currentTheme={currentTheme} 
            isDarkMode={isDarkMode} 
            setIsDarkMode={setIsDarkMode}
            handleLink={handleLink}
          />
        }
        ListFooterComponent={
          <ListFooter 
            currentTheme={currentTheme}
            handleLink={handleLink}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
