import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../global';
import { PROFILE_DATA, SKILLS } from '../data';

interface Theme {
  background: string;
  text: string;
  subText: string;
  card: string;
  primary: string;
  border: string;
}

interface HeaderProps {
  currentTheme: Theme;
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
  handleLink: (url: string) => void;
}

export const ListHeader: React.FC<HeaderProps> = ({ currentTheme, isDarkMode, setIsDarkMode, handleLink }) => (
  <View style={styles.headerContainer}>
    {/* Theme Toggle & Header Top */}
    <View style={styles.topRow}>
        <Text style={[styles.topText, { color: currentTheme.text }]}>Portfolio</Text>
      <View /> 
      <TouchableOpacity onPress={() => setIsDarkMode(!isDarkMode)}>
        <Ionicons 
          name={isDarkMode ? "sunny" : "moon"} 
          size={24} 
          color={currentTheme.text} 
        />
      </TouchableOpacity>
    </View>

    {/* Profile Info */}
    <View style={styles.profileSection}>
      <Image source={PROFILE_DATA.image} style={styles.avatar} />
      <Text style={[styles.name, { color: currentTheme.text }]}>{PROFILE_DATA.name}</Text>
      <Text style={[styles.role, { color: currentTheme.primary }]}>
        <Ionicons 
        name={isDarkMode ? "checkmark-circle" : "checkmark-circle-outline"}
        size={16} 
        color={currentTheme.text}/> {PROFILE_DATA.role}</Text>
      <Text style={[styles.bio, { color: currentTheme.subText }]}>{PROFILE_DATA.bio}</Text>
    </View>

    {/* Divider */}
    <View style={[styles.divider, { borderBottomColor: currentTheme.text }]} />

    {/* Skills */}
    <Text style={[styles.sectionTitle, { color: currentTheme.text }]}>Skills</Text>
    <View style={styles.skillsContainer}>
      {SKILLS.map((skill, index) => (
        <View key={index} style={[styles.skillBadge, { backgroundColor: currentTheme.card, borderColor: currentTheme.border }]}>
          <Text style={[styles.skillText, { color: currentTheme.text }]}>{skill}</Text>
        </View>
      ))}
    </View>

    {/* Divider */}
    <View style={[styles.divider, { borderBottomColor: currentTheme.text }]} />

    <Text style={[styles.sectionTitle, { color: currentTheme.text, marginTop: 30 }]}>Recent Projects</Text>
  </View>
);
