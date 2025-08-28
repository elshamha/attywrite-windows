import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Dimensions,
  Keyboard,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function WriterScreen({ navigation }) {
  const [text, setText] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const textInputRef = useRef(null);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      keyboardDidShowListener?.remove();
      keyboardDidHideListener?.remove();
    };
  }, []);

  useEffect(() => {
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
  }, [text]);

  const handleSave = () => {
    Alert.alert(
      'Save Document',
      'Your document has been saved!',
      [{ text: 'OK' }]
    );
  };

  const handleExport = () => {
    Alert.alert(
      'Export Options',
      'Choose export format:',
      [
        { text: 'PDF', onPress: () => console.log('Export as PDF') },
        { text: 'Word', onPress: () => console.log('Export as Word') },
        { text: 'Text', onPress: () => console.log('Export as Text') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const insertTemplate = (template) => {
    const templates = {
      paragraph: '\n\n    ',
      dialogue: '\n\n"',
      scene: '\n\n--- SCENE BREAK ---\n\n',
      chapter: '\n\n\nCHAPTER \n\n',
    };
    
    const insertion = templates[template] || '';
    setText(prevText => prevText + insertion);
    
    // Focus and position cursor
    setTimeout(() => {
      textInputRef.current?.focus();
    }, 100);
  };

  if (isFullscreen) {
    return (
      <View style={styles.fullscreenContainer}>
        <StatusBar hidden />
        <TouchableOpacity
          style={styles.exitFullscreenBtn}
          onPress={toggleFullscreen}
        >
          <Ionicons name="contract-outline" size={24} color="rgba(255,255,255,0.8)" />
        </TouchableOpacity>
        
        <TextInput
          ref={textInputRef}
          style={styles.fullscreenTextInput}
          value={text}
          onChangeText={setText}
          placeholder="Let your creativity flow..."
          placeholderTextColor="rgba(255,255,255,0.5)"
          multiline
          textAlignVertical="top"
          autoFocus
        />
        
        <BlurView intensity={20} tint="dark" style={styles.fullscreenStats}>
          <Text style={styles.fullscreenWordCount}>
            {wordCount} word{wordCount !== 1 ? 's' : ''}
          </Text>
        </BlurView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Header */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={[styles.header, { paddingTop: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight + 10 }]}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>Quick Write</Text>
          
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerBtn} onPress={handleSave}>
              <Ionicons name="save-outline" size={20} color="white" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerBtn} onPress={handleExport}>
              <Ionicons name="share-outline" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Stats Bar */}
        <BlurView intensity={20} tint="light" style={styles.statsBar}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{wordCount}</Text>
            <Text style={styles.statLabel}>Words</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{text.length}</Text>
            <Text style={styles.statLabel}>Characters</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{Math.ceil(wordCount / 250)}</Text>
            <Text style={styles.statLabel}>Pages</Text>
          </View>
        </BlurView>
      </LinearGradient>

      {/* Writing Area */}
      <View style={[styles.writingArea, { paddingBottom: keyboardHeight > 0 ? 10 : 80 }]}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <TextInput
            ref={textInputRef}
            style={styles.textInput}
            value={text}
            onChangeText={setText}
            placeholder="Start writing your story here...

Every great story begins with a single word. Don't worry about making it perfect – just let your thoughts flow onto the page."
            placeholderTextColor="#a0aec0"
            multiline
            textAlignVertical="top"
            scrollEnabled={false}
            autoFocus
          />
        </ScrollView>
      </View>

      {/* Floating Toolbar */}
      {keyboardHeight === 0 && (
        <BlurView intensity={20} tint="light" style={styles.floatingToolbar}>
          <TouchableOpacity
            style={styles.toolbarBtn}
            onPress={() => insertTemplate('paragraph')}
          >
            <Ionicons name="return-down-forward-outline" size={20} color="#667eea" />
            <Text style={styles.toolbarBtnText}>¶</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.toolbarBtn}
            onPress={() => insertTemplate('dialogue')}
          >
            <Ionicons name="chatbox-outline" size={20} color="#667eea" />
            <Text style={styles.toolbarBtnText}>"</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.toolbarBtn}
            onPress={() => insertTemplate('scene')}
          >
            <Ionicons name="film-outline" size={20} color="#667eea" />
            <Text style={styles.toolbarBtnText}>Scene</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.toolbarBtn}
            onPress={() => insertTemplate('chapter')}
          >
            <Ionicons name="bookmark-outline" size={20} color="#667eea" />
            <Text style={styles.toolbarBtnText}>Ch.</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.toolbarBtn}
            onPress={toggleFullscreen}
          >
            <Ionicons name="expand-outline" size={20} color="#667eea" />
          </TouchableOpacity>
        </BlurView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8faff',
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 20,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 10,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    borderRadius: 15,
    marginHorizontal: 20,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
  },
  statLabel: {
    fontSize: 12,
    color: '#718096',
    marginTop: 2,
  },
  writingArea: {
    flex: 1,
    marginTop: -10,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  textInput: {
    flex: 1,
    fontSize: 18,
    lineHeight: 28,
    color: '#2d3748',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    minHeight: screenHeight * 0.6,
  },
  floatingToolbar: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  toolbarBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  toolbarBtnText: {
    fontSize: 10,
    color: '#667eea',
    marginTop: 2,
    fontWeight: '600',
  },
  // Fullscreen styles
  fullscreenContainer: {
    flex: 1,
    backgroundColor: '#1a202c',
  },
  exitFullscreenBtn: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight + 10,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  fullscreenTextInput: {
    flex: 1,
    fontSize: 18,
    lineHeight: 28,
    color: 'white',
    paddingHorizontal: 20,
    paddingTop: 100,
    paddingBottom: 80,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    textAlignVertical: 'top',
  },
  fullscreenStats: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  fullscreenWordCount: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    fontWeight: '600',
  },
});