import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
// import { BlurView } from 'expo-blur'; // Temporarily removed

const { width: screenWidth } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [greeting, setGreeting] = useState('Good morning');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [recentProjects] = useState([
    { id: 1, title: 'My Novel Draft', wordCount: 15420, lastEdited: '2 hours ago' },
    { id: 2, title: 'Short Story Collection', wordCount: 8340, lastEdited: '1 day ago' },
    { id: 3, title: 'Daily Journal', wordCount: 2890, lastEdited: '3 hours ago' },
  ]);
  const [dailyGoal] = useState({ target: 1000, current: 340 });

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) setGreeting('Good morning');
      else if (hour < 17) setGreeting('Good afternoon');
      else setGreeting('Good evening');
    };

    updateGreeting();
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      updateGreeting();
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const quickActions = [
    {
      title: 'Quick Write',
      icon: 'create-outline',
      color: ['#667eea', '#764ba2'],
      onPress: () => navigation.navigate('Writer'),
    },
    {
      title: 'New Project',
      icon: 'folder-outline',
      color: ['#f093fb', '#f5576c'],
      onPress: () => Alert.alert('New Project', 'Create a new writing project'),
    },
    {
      title: 'Voice Notes',
      icon: 'mic-outline',
      color: ['#4facfe', '#00f2fe'],
      onPress: () => Alert.alert('Voice Notes', 'Record voice memos'),
    },
    {
      title: 'Import Text',
      icon: 'document-text-outline',
      color: ['#43e97b', '#38f9d7'],
      onPress: () => Alert.alert('Import', 'Import documents'),
    },
  ];

  const progressPercentage = (dailyGoal.current / dailyGoal.target) * 100;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Hero Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2', '#667eea']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroSection}
      >
        <View style={styles.heroContent}>
          <Text style={styles.greeting}>{greeting}, Writer!</Text>
          <Text style={styles.heroTitle}>Ready to create something magical?</Text>
          <Text style={styles.heroSubtitle}>Your words have the power to change the world</Text>
          
          {/* Daily Progress */}
          <BlurView intensity={20} tint="light" style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Daily Writing Goal</Text>
              <Text style={styles.progressCount}>{dailyGoal.current} / {dailyGoal.target} words</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${Math.min(progressPercentage, 100)}%` }]} />
            </View>
            <Text style={styles.progressPercent}>{Math.round(progressPercentage)}% complete</Text>
          </BlurView>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickActionCard}
                onPress={action.onPress}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={action.color}
                  style={styles.quickActionGradient}
                >
                  <Ionicons name={action.icon} size={28} color="white" />
                </LinearGradient>
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Projects */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Projects</Text>
            <TouchableOpacity>
              <Text style={styles.sectionLink}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {recentProjects.map((project) => (
            <TouchableOpacity
              key={project.id}
              style={styles.projectCard}
              activeOpacity={0.9}
            >
              <BlurView intensity={10} tint="light" style={styles.projectCardBlur}>
                <View style={styles.projectInfo}>
                  <Text style={styles.projectTitle}>{project.title}</Text>
                  <Text style={styles.projectMeta}>
                    {project.wordCount.toLocaleString()} words • {project.lastEdited}
                  </Text>
                </View>
                <View style={styles.projectActions}>
                  <TouchableOpacity style={styles.projectActionBtn}>
                    <Ionicons name="create-outline" size={20} color="#667eea" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.projectActionBtn}>
                    <Ionicons name="ellipsis-horizontal" size={20} color="#667eea" />
                  </TouchableOpacity>
                </View>
              </BlurView>
            </TouchableOpacity>
          ))}
        </View>

        {/* Writing Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Writing Tip</Text>
          <BlurView intensity={15} tint="light" style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <Ionicons name="bulb-outline" size={24} color="#f093fb" />
              <Text style={styles.tipTitle}>Show, Don't Tell</Text>
            </View>
            <Text style={styles.tipContent}>
              Instead of saying "She was angry," describe her clenched fists, 
              the way she spoke through gritted teeth, or how she slammed the door.
            </Text>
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
  heroSection: {
    paddingTop: Platform.OS === 'ios' ? 60 : StatusBar.currentHeight + 20,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  heroContent: {
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
    fontWeight: '500',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  progressCard: {
    width: screenWidth - 40,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(0, 0, 0, 0.8)',
  },
  progressCount: {
    fontSize: 14,
    color: 'rgba(0, 0, 0, 0.6)',
    fontWeight: '500',
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#43e97b',
    borderRadius: 4,
  },
  progressPercent: {
    fontSize: 12,
    color: 'rgba(0, 0, 0, 0.6)',
    textAlign: 'center',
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
  sectionLink: {
    color: '#667eea',
    fontSize: 16,
    fontWeight: '600',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (screenWidth - 60) / 2,
    alignItems: 'center',
    marginBottom: 20,
  },
  quickActionGradient: {
    width: 70,
    height: 70,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4a5568',
    textAlign: 'center',
  },
  projectCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  projectCardBlur: {
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  projectInfo: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 4,
  },
  projectMeta: {
    fontSize: 14,
    color: '#718096',
  },
  projectActions: {
    flexDirection: 'row',
    gap: 12,
  },
  projectActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
    marginLeft: 12,
  },
  tipContent: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 22,
  },
});