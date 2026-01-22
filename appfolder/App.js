import React, { useState } from 'react';
import { 
  FlatList, 
  Linking, 
  SafeAreaView, 
  StatusBar,
} from 'react-native';
import { styles } from './src/global';
import { PROJECTS, theme } from './src/data';
import { renderProjectItem } from './src/pages/ProjectCard';
import { ListHeader } from './src/pages/Header';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const currentTheme = isDarkMode ? theme.dark : theme.light;

  // Helper to handle link opening
  const handleLink = (url) => {
    Linking.openURL(url).catch((err) => console.error("Couldn't load page", err));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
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
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
