import React from 'react';
import { View, Image, Text, ImageSourcePropType } from 'react-native';
import { styles } from '../global';

interface Project {
  id: string;
  title: string;
  description: string;
  image: ImageSourcePropType;
}

interface Theme {
  background: string;
  text: string;
  subText: string;
  card: string;
  primary: string;
  border: string;
}

export const renderProjectItem = ({ item }: { item: Project }, currentTheme: Theme): React.JSX.Element => (
  <View style={[styles.projectCard, { backgroundColor: currentTheme.card }]}>
    <Image source={item.image} style={styles.projectImage} />
    <View style={styles.projectContent}>
      <Text style={[styles.projectTitle, { color: currentTheme.text }]}>{item.title}</Text>
      <Text style={[styles.projectDesc, { color: currentTheme.subText }]}>{item.description}</Text>
    </View>
  </View>
);
