import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, TextInput, Alert,} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const [flashcards, setFlashcards] = useState([
    { question: 'What is HTML?', answer: 'A language for creating web pages' },
    { question: 'What is CSS?', answer: 'A language for styling web pages' },
  ]);

  const [currentCard, setCurrentCard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const [questionInput, setQuestionInput] = useState('');
  const [answerInput, setAnswerInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // 🔹 Load saved flashcards
  useEffect(() => {
    loadFlashcards();
  }, []);

  const loadFlashcards = async () => {
    try {
      const data = await AsyncStorage.getItem('flashcards');
      if (data !== null) {
        setFlashcards(JSON.parse(data));
      }
    } catch (error) {
      console.log('Error loading data');
    }
  };

  // 🔹 Save flashcards whenever they change
  useEffect(() => {
    saveFlashcards();
  }, [flashcards]);

  const saveFlashcards = async () => {
    try {
      await AsyncStorage.setItem('flashcards', JSON.stringify(flashcards));
    } catch (error) {
      console.log('Error saving data');
    }
  };

  const handleNext = () => {
    let next = currentCard + 1;
    if (next >= flashcards.length) next = 0;
    setCurrentCard(next);
    setShowAnswer(false);
  };

  const handlePrev = () => {
    let prev = currentCard - 1;
    if (prev < 0) prev = flashcards.length - 1;
    setCurrentCard(prev);
    setShowAnswer(false);
  };

  const handleAddCard = () => {
    if (!questionInput || !answerInput) {
      Alert.alert('Error', 'Please enter both question and answer');
      return;
    }

    const newCard = { question: questionInput, answer: answerInput };
    setFlashcards([...flashcards, newCard]);

    setQuestionInput('');
    setAnswerInput('');
  };

  const handleDeleteCard = () => {
    if (flashcards.length === 1) {
      Alert.alert('Error', 'Cannot delete the last card');
      return;
    }

    const newCards = flashcards.filter((_, index) => index !== currentCard);
    setFlashcards(newCards);
    setCurrentCard(0);
  };

  const handleEditCard = () => {
    setQuestionInput(flashcards[currentCard].question);
    setAnswerInput(flashcards[currentCard].answer);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!questionInput || !answerInput) {
      Alert.alert('Error', 'Please enter both question and answer');
      return;
    }

    const updatedCards = [...flashcards];
    updatedCards[currentCard] = {
      question: questionInput,
      answer: answerInput,
    };

    setFlashcards(updatedCards);
    setIsEditing(false);
    setQuestionInput('');
    setAnswerInput('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Flashcard Quiz App</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>
          {showAnswer
            ? flashcards[currentCard]?.answer
            : flashcards[currentCard]?.question}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowAnswer(!showAnswer)}
      >
        <Text style={styles.buttonText}>
          {showAnswer ? 'Hide Answer' : 'Show Answer'}
        </Text>
      </TouchableOpacity>

      <View style={styles.navigation}>
        <Button title="Previous" onPress={handlePrev} />
        <Button title="Next" onPress={handleNext} />
      </View>

      <TextInput
        placeholder="Enter Question"
        value={questionInput}
        onChangeText={setQuestionInput}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Answer"
        value={answerInput}
        onChangeText={setAnswerInput}
        style={styles.input}
      />

      {isEditing ? (
        <Button title="Save Edit" onPress={handleSaveEdit} />
      ) : (
        <Button title="Add Card" onPress={handleAddCard} />
      )}

      <View style={styles.navigation}>
        <Button title="Edit" onPress={handleEditCard} />
        <Button title="Delete" onPress={handleDeleteCard} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 10,
    marginBottom: 20,
    minHeight: 150,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  cardText: {
    fontSize: 18,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 6,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
    marginVertical: 10,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});