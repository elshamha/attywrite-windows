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

export default function SimpleSettingsScreen() {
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

  const SettingItem = ({ icon, title, subtitle, rightComponent, onPress }) => (
    <TouchableOpacity 
      style={styles.settingCard}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={styles.settingLeft}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerIcon}>⚙️</Text>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>Customize your writing experience</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Writing Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Writing Preferences</Text>
          
          <SettingItem
            icon="💾"
            title="Auto Save"
            subtitle="Automatically save your work as you type"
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
            icon="📝"
            title="Word Count"
            subtitle="Show word count while writing"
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
            icon="✅"
            title="Spell Check"
            subtitle="Enable spell checking and corrections"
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
            icon="👁️"
            title="Focus Mode"
            subtitle="Hide distractions while writing"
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
            icon="🔔"
            title="Push Notifications"
            subtitle="Get notified about important updates"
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
            icon="⏰"
            title="Daily Writing Reminder"
            subtitle="Get reminded to write every day"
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
            icon="🌙"
            title="Dark Mode"
            subtitle="Use dark theme for comfortable writing"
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
            icon="☁️"
            title="Backup & Sync"
            subtitle="Sync your work across devices"
            onPress={handleBackup}
            rightComponent={<Text style={styles.chevron}>›</Text>}
          />
        </View>

        {/* Support & Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support & Info</Text>
          
          <SettingItem
            icon="❓"
            title="Help & Support"
            subtitle="Get help and contact support"
            onPress={handleSupport}
            rightComponent={<Text style={styles.chevron}>›</Text>}
          />
          
          <SettingItem
            icon="🛡️"
            title="Privacy Policy"
            subtitle="How we protect your data"
            onPress={handlePrivacy}
            rightComponent={<Text style={styles.chevron}>›</Text>}
          />
          
          <SettingItem
            icon="ℹ️"
            title="About"
            subtitle="App version and information"
            onPress={handleAbout}
            rightComponent={<Text style={styles.chevron}>›</Text>}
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
  header: {
    backgroundColor: '#667eea',
    paddingTop: Platform.OS === 'ios' ? 60 : StatusBar.currentHeight + 20,
    paddingBottom: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 32,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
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
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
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
    fontSize: 24,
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
  chevron: {
    fontSize: 20,
    color: '#a0aec0',
  },
});