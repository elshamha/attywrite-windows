import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

export default function SimpleProfileScreen() {
  const userStats = {
    totalWords: 45680,
    documentsCreated: 23,
    daysActive: 47,
    averageWordsPerDay: 970,
    streakDays: 12,
    favoriteGenre: 'Fiction',
  };

  const achievements = [
    {
      id: 1,
      title: 'First Steps',
      description: 'Write your first 100 words',
      icon: '👣',
      color: '#43e97b',
      unlocked: true,
    },
    {
      id: 2,
      title: 'Word Warrior',
      description: 'Write 1,000 words in a single day',
      icon: '⚔️',
      color: '#f093fb',
      unlocked: true,
    },
    {
      id: 3,
      title: 'Consistent Creator',
      description: 'Write for 7 days straight',
      icon: '📅',
      color: '#4facfe',
      unlocked: true,
    },
    {
      id: 4,
      title: 'Novel in Progress',
      description: 'Write 50,000 words total',
      icon: '📚',
      color: '#ffd93d',
      unlocked: false,
    },
  ];

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing feature coming soon!');
  };

  const handleViewAchievement = (achievement) => {
    Alert.alert(
      achievement.title,
      achievement.description + (achievement.unlocked ? '\n\n✅ Unlocked!' : '\n\n🔒 Keep writing to unlock this achievement!'),
      [{ text: 'OK' }]
    );
  };

  const handleExportData = () => {
    Alert.alert(
      'Export Writing Data',
      'Export all your writing statistics and documents?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Export', onPress: () => console.log('Exporting data...') },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          
          <Text style={styles.userName}>Creative Writer</Text>
          <Text style={styles.userTitle}>Aspiring Novelist</Text>
          
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Text style={styles.editButtonText}>✏️ Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Writing Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Writing Statistics</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>✏️</Text>
              <Text style={styles.statNumber}>{userStats.totalWords.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Total Words</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📄</Text>
              <Text style={styles.statNumber}>{userStats.documentsCreated}</Text>
              <Text style={styles.statLabel}>Documents</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📅</Text>
              <Text style={styles.statNumber}>{userStats.daysActive}</Text>
              <Text style={styles.statLabel}>Days Active</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📈</Text>
              <Text style={styles.statNumber}>{userStats.averageWordsPerDay}</Text>
              <Text style={styles.statLabel}>Avg/Day</Text>
            </View>
          </View>
        </View>

        {/* Current Streak */}
        <View style={styles.section}>
          <View style={styles.streakCard}>
            <View style={styles.streakHeader}>
              <Text style={styles.streakIcon}>🔥</Text>
              <Text style={styles.streakTitle}>Writing Streak</Text>
            </View>
            <Text style={styles.streakNumber}>{userStats.streakDays} days</Text>
            <Text style={styles.streakDescription}>
              Keep it up! You're on a roll 🔥
            </Text>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Achievements</Text>
            <Text style={styles.achievementCount}>
              {achievements.filter(a => a.unlocked).length} / {achievements.length}
            </Text>
          </View>
          
          <View style={styles.achievementsGrid}>
            {achievements.map((achievement) => (
              <TouchableOpacity
                key={achievement.id}
                style={[
                  styles.achievementCard,
                  !achievement.unlocked && styles.achievementLocked
                ]}
                onPress={() => handleViewAchievement(achievement)}
                activeOpacity={0.8}
              >
                <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                <Text style={[
                  styles.achievementTitle,
                  !achievement.unlocked && styles.achievementTitleLocked
                ]}>
                  {achievement.title}
                </Text>
                <Text style={[
                  styles.achievementDescription,
                  !achievement.unlocked && styles.achievementDescriptionLocked
                ]}>
                  {achievement.description}
                </Text>
                {achievement.unlocked && (
                  <Text style={styles.unlockedBadge}>✅</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <View style={styles.preferenceCard}>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceLeft}>
                <Text style={styles.preferenceIcon}>📖</Text>
                <Text style={styles.preferenceLabel}>Favorite Genre</Text>
              </View>
              <Text style={styles.preferenceValue}>{userStats.favoriteGenre}</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.preferenceCard} onPress={handleExportData}>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceLeft}>
                <Text style={styles.preferenceIcon}>💾</Text>
                <Text style={styles.preferenceLabel}>Export Data</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </View>
          </TouchableOpacity>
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
  },
  profileHeader: {
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 40,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  userTitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 20,
  },
  editButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  editButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    marginTop: -20,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 16,
  },
  achievementCount: {
    fontSize: 16,
    color: '#667eea',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: (screenWidth - 60) / 2,
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
  streakCard: {
    padding: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  streakHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  streakIcon: {
    fontSize: 28,
  },
  streakTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
  },
  streakNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ff6b6b',
    marginBottom: 8,
  },
  streakDescription: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementCard: {
    width: (screenWidth - 60) / 2,
    marginBottom: 15,
    borderRadius: 16,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 4,
    textAlign: 'center',
  },
  achievementTitleLocked: {
    color: '#a0aec0',
  },
  achievementDescription: {
    fontSize: 12,
    color: '#718096',
    textAlign: 'center',
    lineHeight: 16,
  },
  achievementDescriptionLocked: {
    color: '#cbd5e0',
  },
  unlockedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    fontSize: 16,
  },
  preferenceCard: {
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
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  preferenceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  preferenceIcon: {
    fontSize: 24,
  },
  preferenceLabel: {
    fontSize: 16,
    color: '#2d3748',
    fontWeight: '500',
  },
  preferenceValue: {
    fontSize: 16,
    color: '#667eea',
    fontWeight: '600',
  },
  chevron: {
    fontSize: 20,
    color: '#a0aec0',
  },
});