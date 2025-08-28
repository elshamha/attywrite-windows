import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    autoSave: true,
    wordCount: true,
    spellCheck: true,
    focusMode: false,
    dailyReminder: true,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleAbout = () => {
    Alert.alert(
      'About Writer\'s Web Dream',
      'Version 1.0.0\n\nA beautiful writing app designed for creative minds everywhere.\n\nMade with ❤️ for writers, by writers.',
      [{ text: 'OK' }]
    );
  };

  const handleSupport = () => {
    Alert.alert(
      'Support',
      'Need help? Contact us at:\nsupport@writerswebdream.com\n\nOr visit our help center for tutorials and FAQs.',
      [{ text: 'OK' }]
    );
  };

  const handlePrivacy = () => {
    Alert.alert(
      'Privacy Policy',
      'Your privacy is important to us. We never share your writing or personal data with third parties.\n\nAll documents are stored securely on your device.',
      [{ text: 'OK' }]
    );
  };

  const handleBackup = () => {
    Alert.alert(
      'Backup & Sync',
      'Coming soon: Cloud backup and sync across all your devices!',
      [{ text: 'OK' }]
    );
  };

  const SettingItem = ({ icon, title, subtitle, rightComponent, onPress, iconColor = '#667eea' }) => (
    <BlurView intensity={15} tint="light" style={styles.settingCard}>
      <TouchableOpacity 
        style={styles.settingItem} 
        onPress={onPress}
        activeOpacity={onPress ? 0.7 : 1}
      >
        <View style={styles.settingLeft}>
          <View style={[styles.settingIcon, { backgroundColor: iconColor + '15' }]}>
            <Ionicons name={icon} size={24} color={iconColor} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>{title}</Text>
            {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
          </View>
        </View>
        {rightComponent}
      </TouchableOpacity>
    </BlurView>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2', '#667eea']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerSection}
      >
        <View style={styles.header}>
          <Ionicons name="settings" size={32} color="white" />
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Customize your writing experience</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Writing Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Writing Preferences</Text>
          
          <SettingItem
            icon="save-outline"
            title="Auto Save"
            subtitle="Automatically save your work as you type"
            iconColor="#43e97b"
            rightComponent={
              <Switch
                value={settings.autoSave}
                onValueChange={() => toggleSetting('autoSave')}
                trackColor={{ false: '#e2e8f0', true: '#43e97b40' }}
                thumbColor={settings.autoSave ? '#43e97b' : '#cbd5e0'}
              />
            }
          />
          
          <SettingItem
            icon="text-outline"
            title="Word Count"
            subtitle="Show word count while writing"
            iconColor="#f093fb"
            rightComponent={
              <Switch
                value={settings.wordCount}
                onValueChange={() => toggleSetting('wordCount')}
                trackColor={{ false: '#e2e8f0', true: '#f093fb40' }}
                thumbColor={settings.wordCount ? '#f093fb' : '#cbd5e0'}
              />
            }
          />
          
          <SettingItem
            icon="checkmark-circle-outline"
            title="Spell Check"
            subtitle="Enable spell checking and corrections"
            iconColor="#4facfe"
            rightComponent={
              <Switch
                value={settings.spellCheck}
                onValueChange={() => toggleSetting('spellCheck')}
                trackColor={{ false: '#e2e8f0', true: '#4facfe40' }}
                thumbColor={settings.spellCheck ? '#4facfe' : '#cbd5e0'}
              />
            }
          />
          
          <SettingItem
            icon="eye-off-outline"
            title="Focus Mode"
            subtitle="Hide distractions while writing"
            iconColor="#ff6b6b"
            rightComponent={
              <Switch
                value={settings.focusMode}
                onValueChange={() => toggleSetting('focusMode')}
                trackColor={{ false: '#e2e8f0', true: '#ff6b6b40' }}
                thumbColor={settings.focusMode ? '#ff6b6b' : '#cbd5e0'}
              />
            }
          />
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          
          <SettingItem
            icon="notifications-outline"
            title="Push Notifications"
            subtitle="Get notified about important updates"
            iconColor="#ffd93d"
            rightComponent={
              <Switch
                value={settings.notifications}
                onValueChange={() => toggleSetting('notifications')}
                trackColor={{ false: '#e2e8f0', true: '#ffd93d40' }}
                thumbColor={settings.notifications ? '#ffd93d' : '#cbd5e0'}
              />
            }
          />
          
          <SettingItem
            icon="alarm-outline"
            title="Daily Writing Reminder"
            subtitle="Get reminded to write every day"
            iconColor="#fa709a"
            rightComponent={
              <Switch
                value={settings.dailyReminder}
                onValueChange={() => toggleSetting('dailyReminder')}
                trackColor={{ false: '#e2e8f0', true: '#fa709a40' }}
                thumbColor={settings.dailyReminder ? '#fa709a' : '#cbd5e0'}
              />
            }
          />
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <SettingItem
            icon="moon-outline"
            title="Dark Mode"
            subtitle="Use dark theme for comfortable writing"
            iconColor="#4a5568"
            rightComponent={
              <Switch
                value={settings.darkMode}
                onValueChange={() => toggleSetting('darkMode')}
                trackColor={{ false: '#e2e8f0', true: '#4a556840' }}
                thumbColor={settings.darkMode ? '#4a5568' : '#cbd5e0'}
              />
            }
          />
        </View>

        {/* Data & Backup */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data & Backup</Text>
          
          <SettingItem
            icon="cloud-upload-outline"
            title="Backup & Sync"
            subtitle="Sync your work across devices"
            iconColor="#38f9d7"
            onPress={handleBackup}
            rightComponent={
              <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
            }
          />
        </View>

        {/* Support & Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support & Info</Text>
          
          <SettingItem
            icon="help-circle-outline"
            title="Help & Support"
            subtitle="Get help and contact support"
            iconColor="#667eea"
            onPress={handleSupport}
            rightComponent={
              <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
            }
          />
          
          <SettingItem
            icon="shield-checkmark-outline"
            title="Privacy Policy"
            subtitle="How we protect your data"
            iconColor="#43e97b"
            onPress={handlePrivacy}
            rightComponent={
              <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
            }
          />
          
          <SettingItem
            icon="information-circle-outline"
            title="About"
            subtitle="App version and information"
            iconColor="#f093fb"
            onPress={handleAbout}
            rightComponent={
              <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
            }
          />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8faff',
  },
  headerSection: {
    paddingTop: Platform.OS === 'ios' ? 60 : StatusBar.currentHeight + 20,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 16,
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  content: {
    flex: 1,
    marginTop: -20,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 16,
  },
  settingCard: {
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: '#2d3748',
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 18,
  },
});