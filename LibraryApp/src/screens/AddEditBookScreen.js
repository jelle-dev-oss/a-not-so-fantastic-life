import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import api from '../services/api';

export default function AddEditBookScreen({ route, navigation }) {
  const { book } = route.params || {};
  const isEdit = !!book;

  const [title, setTitle] = useState(book?.title || '');
  const [author, setAuthor] = useState(book?.author || '');
  const [isbn, setIsbn] = useState(book?.isbn || '');
  const [quantity, setQuantity] = useState(book?.quantity?.toString() || '');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title || !author || !isbn || !quantity) {
      Alert.alert('Validation Error', 'All fields are required');
      return;
    }

    setLoading(true);
    try {
      const payload = { title, author, isbn, quantity: parseInt(quantity, 10) };

      if (isEdit) {
        await api.put(`/books/${book.id}`, payload);
        Alert.alert('Success', 'Book updated successfully');
      } else {
        await api.post('/books', payload);
        Alert.alert('Success', 'Book added successfully');
      }
      navigation.goBack();
    } catch (error) {
      const errors = error.response?.data?.errors;
      if (errors) {
        const errorMsg = Object.values(errors).flat().join('\n');
        Alert.alert('Validation Error', errorMsg);
      } else {
        Alert.alert('Error', error.response?.data?.message || 'Failed to save book');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{isEdit ? 'Edit Book' : 'Add New Book'}</Text>

      <TextInput style={styles.input} placeholder="Title" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Author" value={author} onChangeText={setAuthor} />
      <TextInput style={styles.input} placeholder="ISBN" value={isbn} onChangeText={setIsbn} autoCapitalize="characters" />
      <TextInput style={styles.input} placeholder="Quantity" value={quantity} onChangeText={setQuantity} keyboardType="numeric" />

      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>{isEdit ? 'Update Book' : 'Add Book'}</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
  submitBtn: { backgroundColor: '#34c759', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  submitText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});