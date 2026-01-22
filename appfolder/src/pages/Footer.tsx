import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../global';
import { PROFILE_DATA } from '../data';

interface Theme {
  background: string;
  text: string;
  subText: string;
  card: string;
  primary: string;
  border: string;
}

interface FooterProps {
  currentTheme: Theme;
  handleLink: (url: string) => void;
}

export const ListFooter: React.FC<FooterProps> = ({ currentTheme, handleLink }) => (
  <View style={styles.footerContainer}>
    <Text style={[styles.sectionTitle, { color: currentTheme.text }]}>Contact</Text>
    
    <View style={styles.socialRow}>
      <TouchableOpacity onPress={() => handleLink(`mailto:${PROFILE_DATA.email}`)} style={[styles.socialBtn, { backgroundColor: currentTheme.primary }]}>
         <Ionicons name="mail" size={20} color="#FFF" />
         <Text style={styles.contactText}>Contact Me</Text>
      </TouchableOpacity>

      {PROFILE_DATA.socials.map((social, index) => (
        <TouchableOpacity key={index} onPress={() => handleLink(social.url)} style={styles.iconBtn}>
          <Ionicons name={social.name as any} size={28} color={currentTheme.text} />
        </TouchableOpacity>
      ))}
    </View>
  </View>
);
