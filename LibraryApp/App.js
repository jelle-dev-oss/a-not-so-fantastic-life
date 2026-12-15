import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, AuthContext } from './src/context/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import BookListScreen from './src/screens/BookListScreen';
import AddEditBookScreen from './src/screens/AddEditBookScreen';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { user, isLoading } = useContext(AuthContext);

  if (isLoading) return null;

  return (
    <Stack.Navigator>
      {user ? (
        <>
          <Stack.Screen name="BookList" component={BookListScreen} options={{ title: 'Library Books' }} />
          <Stack.Screen name="AddEditBook" component={AddEditBookScreen} options={{ title: 'Book Details' }} />
        </>
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}