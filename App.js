import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, AuthContext } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import Home from './src/components/Home';
import ProductDetail from './src/components/ProductDetail';
import Cart from './src/components/Cart';
import Profile from './src/components/Profile';
import Login from './src/components/Login';
import Register from './src/components/Register';
import AdminDashboardScreen from './src/screens/AdminDashboardScreen';
import AdminLoginScreen from './src/screens/AdminLoginScreen';
import AdminUsersScreen from './src/screens/AdminUsersScreen';
import AdminProductsScreen from './src/screens/AdminProductsScreen';

const Stack = createStackNavigator();

function AppNavigator() {
  const { isAdmin, isAuthenticated } = useContext(AuthContext);

  return (
    <Stack.Navigator
      initialRouteName={isAuthenticated ? (isAdmin ? "AdminDashboard" : "Home") : "Home"}
      screenOptions={{
        headerStyle: {
          backgroundColor: '#6c757d',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      {isAdmin ? (
        // Admin screens
        <>
          <Stack.Screen 
            name="AdminDashboard" 
            component={AdminDashboardScreen} 
            options={{ title: 'Admin Dashboard' }}
          />
          <Stack.Screen 
            name="AdminUsers" 
            component={AdminUsersScreen} 
            options={{ title: 'Manage Users' }}
          />
          <Stack.Screen 
            name="AdminProducts" 
            component={AdminProductsScreen} 
            options={{ title: 'Manage Products' }}
          />
        </>
      ) : (
        // Customer screens
        <>
          <Stack.Screen 
            name="Home" 
            component={Home} 
            options={{ title: 'StyleCart' }}
          />
          <Stack.Screen 
            name="ProductDetail" 
            component={ProductDetail} 
            options={{ title: 'Product Details' }}
          />
          <Stack.Screen 
            name="Cart" 
            component={Cart} 
            options={{ title: 'Shopping Cart' }}
          />
          <Stack.Screen 
            name="Profile" 
            component={Profile} 
            options={{ title: 'Profile' }}
          />
        </>
      )}
      
      {/* Login/Register screens available to both */}
      <Stack.Screen 
        name="Login" 
        component={Login} 
        options={{ title: 'Sign In', headerShown: false }}
      />
      <Stack.Screen 
        name="Register" 
        component={Register} 
        options={{ title: 'Create Account', headerShown: false }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <AppNavigator />
        </NavigationContainer>
      </CartProvider>
    </AuthProvider>
  );
}
