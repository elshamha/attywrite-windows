import React from 'react';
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

const { width: screenWidth } = Dimensions.get('window');

export default function SimpleHomeScreen({ navigation }) {
  const handleQuickWrite = () => {
    navigation.navigate('Writer');
  };

  const handleNewProject = () => {
    Alert.alert('New Project', 'Create a new writing project');
  };

  const handleVoiceNotes = () => {
    Alert.alert('Voice Notes', 'Record voice memos - coming soon!');
  };

  const handleImportText = () => {
    Alert.alert('Import', 'Import documents - coming soon!');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning, Writer!</Text>
        <Text style={styles.title}>Ready to create something magical?</Text>
        <Text style={styles.subtitle}>Your words have the power to change the world</Text>
        
        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Daily Writing Goal</Text>
            <Text style={styles.progressCount}>340 / 1000 words</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '34%' }]} />
          </View>
          <Text style={styles.progressPercent}>34% complete</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionCard} onPress={handleQuickWrite}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#667eea' }]}>
                <Text style={styles.iconText}>✏️</Text>
              </View>
              <Text style={styles.quickActionText}>Quick Write</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionCard} onPress={handleNewProject}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#f093fb' }]}>
                <Text style={styles.iconText}>📁</Text>
              </View>
              <Text style={styles.quickActionText}>New Project</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionCard} onPress={handleVoiceNotes}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#4facfe' }]}>
                <Text style={styles.iconText}>🎤</Text>
              </View>
              <Text style={styles.quickActionText}>Voice Notes</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionCard} onPress={handleImportText}>
              <View style={[styles.quickActionIcon, { backgroundColor: '#43e97b' }]}>
                <Text style={styles.iconText}>📄</Text>
              </View>
              <Text style={styles.quickActionText}>Import Text</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Projects */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Projects</Text>
          
          <TouchableOpacity style={styles.projectCard}>
            <View style={styles.projectInfo}>
              <Text style={styles.projectTitle}>My Novel Draft</Text>
              <Text style={styles.projectMeta}>15,420 words • 2 hours ago</Text>
            </View>
            <TouchableOpacity style={styles.projectActionBtn}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.projectCard}>
            <View style={styles.projectInfo}>
              <Text style={styles.projectTitle}>Short Story Collection</Text>
              <Text style={styles.projectMeta}>8,340 words • 1 day ago</Text>
            </View>
            <TouchableOpacity style={styles.projectActionBtn}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.projectCard}>
            <View style={styles.projectInfo}>
              <Text style={styles.projectTitle}>Daily Journal</Text>
              <Text style={styles.projectMeta}>2,890 words • 3 hours ago</Text>
            </View>
            <TouchableOpacity style={styles.projectActionBtn}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </View>

        {/* Writing Tip */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Writing Tip</Text>
          <View style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <Text style={styles.tipIcon}>💡</Text>
              <Text style={styles.tipTitle}>Show, Don't Tell</Text>
            </View>
            <Text style={styles.tipContent}>
              Instead of saying "She was angry," describe her clenched fists, 
              the way she spoke through gritted teeth, or how she slammed the door.
            </Text>
          </View>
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
  greeting: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
    fontWeight: '500',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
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
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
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
    color: 'white',
  },
  progressCount: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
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
    color: 'rgba(255, 255, 255, 0.8)',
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
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 16,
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
  quickActionIcon: {
    width: 70,
    height: 70,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconText: {
    fontSize: 28,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4a5568',
    textAlign: 'center',
  },
  projectCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    flexDirection: 'row',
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
  projectActionBtn: {
    backgroundColor: '#667eea',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  editBtnText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  tipCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3748',
  },
  tipContent: {
    fontSize: 15,
    color: '#4a5568',
    lineHeight: 22,
  },
});