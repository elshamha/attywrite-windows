import React, { useState, useEffect } from 'react';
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
  Alert,
} from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function SimpleWriterScreen({ navigation }) {
  const [text, setText] = useState('');
  const [wordCount, setWordCount] = useState(0);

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

  const insertTemplate = (template) => {
    const templates = {
      paragraph: '\n\n    ',
      dialogue: '\n\n"',
      scene: '\n\n--- SCENE BREAK ---\n\n',
      chapter: '\n\n\nCHAPTER \n\n',
    };
    
    const insertion = templates[template] || '';
    setText(prevText => prevText + insertion);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>Quick Write</Text>
          
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerBtn} onPress={handleSave}>
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerBtn} onPress={handleExport}>
              <Text style={styles.btnText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Stats Bar */}
        <View style={styles.statsBar}>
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
        </View>
      </View>

      {/* Writing Area */}
      <View style={styles.writingArea}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <TextInput
            style={styles.textInput}
            value={text}
            onChangeText={setText}
            placeholder={`Start writing your story here...

Every great story begins with a single word. Don't worry about making it perfect – just let your thoughts flow onto the page.`}
            placeholderTextColor="#a0aec0"
            multiline
            textAlignVertical="top"
            scrollEnabled={false}
            autoFocus
          />
        </ScrollView>
      </View>

      {/* Floating Toolbar */}
      <View style={styles.floatingToolbar}>
        <TouchableOpacity
          style={styles.toolbarBtn}
          onPress={() => insertTemplate('paragraph')}
        >
          <Text style={styles.toolbarBtnText}>¶</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.toolbarBtn}
          onPress={() => insertTemplate('dialogue')}
        >
          <Text style={styles.toolbarBtnText}>"</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.toolbarBtn}
          onPress={() => insertTemplate('scene')}
        >
          <Text style={styles.toolbarBtnText}>Scene</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.toolbarBtn}
          onPress={() => insertTemplate('chapter')}
        >
          <Text style={styles.toolbarBtnText}>Ch.</Text>
        </TouchableOpacity>
      </View>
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
    paddingTop: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight + 10,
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
  backText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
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
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
  },
  btnText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    marginHorizontal: 20,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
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
    paddingBottom: 100,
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
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  toolbarBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  toolbarBtnText: {
    fontSize: 16,
    color: '#667eea',
    fontWeight: '600',
  },
});