import React, { useState } from 'react';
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
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

const { width: screenWidth } = Dimensions.get('window');

export default function ProfileScreen() {
  const [userStats] = useState({
    totalWords: 45680,
    documentsCreated: 23,
    daysActive: 47,
    averageWordsPerDay: 970,
    streakDays: 12,
    favoriteGenre: 'Fiction',
  });

  const [achievements] = useState([
    {
      id: 1,
      title: 'First Steps',
      description: 'Write your first 100 words',
      icon: 'footsteps-outline',
      color: '#43e97b',
      unlocked: true,
    },
    {
      id: 2,
      title: 'Word Warrior',
      description: 'Write 1,000 words in a single day',
      icon: 'sword-outline',
      color: '#f093fb',
      unlocked: true,
    },
    {
      id: 3,
      title: 'Consistent Creator',
      description: 'Write for 7 days straight',
      icon: 'calendar-outline',
      color: '#4facfe',
      unlocked: true,
    },
    {
      id: 4,
      title: 'Novel in Progress',
      description: 'Write 50,000 words total',
      icon: 'library-outline',
      color: '#ffd93d',
      unlocked: false,
    },
  ]);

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
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2', '#667eea']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerSection}
      >
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={['#f093fb', '#f5576c']}
              style={styles.avatar}
            >
              <Ionicons name="person" size={40} color="white" />
            </LinearGradient>
          </View>
          
          <Text style={styles.userName}>Creative Writer</Text>
          <Text style={styles.userTitle}>Aspiring Novelist</Text>
          
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Ionicons name="create-outline" size={16} color="white" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Writing Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Writing Statistics</Text>
          
          <View style={styles.statsGrid}>
            <BlurView intensity={15} tint="light" style={styles.statCard}>
              <Ionicons name="create-outline" size={32} color="#667eea" />
              <Text style={styles.statNumber}>{userStats.totalWords.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Total Words</Text>
            </BlurView>
            
            <BlurView intensity={15} tint="light" style={styles.statCard}>
              <Ionicons name="document-text-outline" size={32} color="#f093fb" />
              <Text style={styles.statNumber}>{userStats.documentsCreated}</Text>
              <Text style={styles.statLabel}>Documents</Text>
            </BlurView>
            
            <BlurView intensity={15} tint="light" style={styles.statCard}>
              <Ionicons name="calendar-outline" size={32} color="#4facfe" />
              <Text style={styles.statNumber}>{userStats.daysActive}</Text>
              <Text style={styles.statLabel}>Days Active</Text>
            </BlurView>
            
            <BlurView intensity={15} tint="light" style={styles.statCard}>
              <Ionicons name="trending-up-outline" size={32} color="#43e97b" />
              <Text style={styles.statNumber}>{userStats.averageWordsPerDay}</Text>
              <Text style={styles.statLabel}>Avg/Day</Text>
            </BlurView>
          </View>
        </View>

        {/* Current Streak */}
        <View style={styles.section}>
          <BlurView intensity={15} tint="light" style={styles.streakCard}>
            <View style={styles.streakHeader}>
              <Ionicons name="flame-outline" size={28} color="#ff6b6b" />
              <Text style={styles.streakTitle}>Writing Streak</Text>
            </View>
            <Text style={styles.streakNumber}>{userStats.streakDays} days</Text>
            <Text style={styles.streakDescription}>
              Keep it up! You're on a roll 🔥
            </Text>
          </BlurView>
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
                <BlurView 
                  intensity={achievement.unlocked ? 15 : 8} 
                  tint="light" 
                  style={styles.achievementCardBlur}
                >
                  <View style={[
                    styles.achievementIcon,
                    { backgroundColor: achievement.unlocked ? achievement.color : '#e2e8f0' }
                  ]}>
                    <Ionicons 
                      name={achievement.icon} 
                      size={24} 
                      color={achievement.unlocked ? 'white' : '#a0aec0'} 
                    />
                  </View>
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
                    <View style={styles.unlockedBadge}>
                      <Ionicons name="checkmark-circle" size={16} color="#43e97b" />
                    </View>
                  )}
                </BlurView>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <BlurView intensity={15} tint="light" style={styles.preferenceCard}>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="book-outline" size={24} color="#667eea" />
                <Text style={styles.preferenceLabel}>Favorite Genre</Text>
              </View>
              <Text style={styles.preferenceValue}>{userStats.favoriteGenre}</Text>
            </View>
          </BlurView>
          
          <BlurView intensity={15} tint="light" style={styles.preferenceCard}>
            <TouchableOpacity style={styles.preferenceItem} onPress={handleExportData}>
              <View style={styles.preferenceLeft}>
                <Ionicons name="download-outline" size={24} color="#f093fb" />
                <Text style={styles.preferenceLabel}>Export Data</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
            </TouchableOpacity>
          </BlurView>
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
  profileHeader: {
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  userTitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 20,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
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
    borderRadius: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
  streakCard: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
  },
  streakHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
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
    overflow: 'hidden',
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementCardBlur: {
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    position: 'relative',
  },
  achievementIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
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
  },
  preferenceCard: {
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    overflow: 'hidden',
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
});