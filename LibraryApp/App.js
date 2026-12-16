import React, { useContext } from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AuthProvider, AuthContext } from './src/context/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import BookListScreen from './src/screens/BookListScreen';
import AddEditBookScreen from './src/screens/AddEditBookScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const BookStack = createNativeStackNavigator();

function BookNavigator() {
  return (
    <BookStack.Navigator>
      <BookStack.Screen
        name="BookList"
        component={BookListScreen}
        options={{ title: 'Library Books' }}
      />
      <BookStack.Screen
        name="AddEditBook"
        component={AddEditBookScreen}
        options={({ route }) => ({
          title: route.params?.book ? 'Edit Book' : 'Add Book',
        })}
      />
    </BookStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tab.Screen
        name="Books"
        component={BookNavigator}
        options={{
          tabBarLabel: 'Books',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>📚</Text>,
        }}
      />
      <Tab.Screen
        name="AddBook"
        component={AddEditBookScreen}
        options={{
          title: 'Add Book',
          tabBarLabel: 'Add',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>➕</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  const { user, isLoading } = useContext(AuthContext);

  if (isLoading) return null;

  return (
    <Stack.Navigator>
      {user ? (
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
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