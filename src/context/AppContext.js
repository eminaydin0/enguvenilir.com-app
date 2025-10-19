import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Context oluştur
const AppContext = createContext();

// Action types
const ACTIONS = {
  SET_USER: 'SET_USER',
  SET_LOCATION: 'SET_LOCATION',
  ADD_FAVORITE: 'ADD_FAVORITE',
  REMOVE_FAVORITE: 'REMOVE_FAVORITE',
  SET_FAVORITES: 'SET_FAVORITES',
  ADD_RECENT_SEARCH: 'ADD_RECENT_SEARCH',
  SET_RECENT_SEARCHES: 'SET_RECENT_SEARCHES',
  SET_NOTIFICATIONS: 'SET_NOTIFICATIONS',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
};

// Initial state
const initialState = {
  user: null,
  selectedLocation: {
    city: 'Kayseri',
    cityId: 38,
    district: 'Melikgazi'
  },
  favorites: [],
  recentSearches: [],
  notifications: [],
  isLoading: false,
  error: null,
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_USER:
      return { ...state, user: action.payload };
    
    case ACTIONS.SET_LOCATION:
      return { ...state, selectedLocation: action.payload };
    
    case ACTIONS.ADD_FAVORITE:
      if (!state.favorites.includes(action.payload)) {
        const newFavorites = [...state.favorites, action.payload];
        return { ...state, favorites: newFavorites };
      }
      return state;
    
    case ACTIONS.REMOVE_FAVORITE:
      const filteredFavorites = state.favorites.filter(id => id !== action.payload);
      return { ...state, favorites: filteredFavorites };
    
    case ACTIONS.ADD_RECENT_SEARCH:
      const newSearches = [action.payload, ...state.recentSearches.filter(s => s !== action.payload)].slice(0, 10);
      return { ...state, recentSearches: newSearches };
    
    case ACTIONS.SET_FAVORITES:
      return { ...state, favorites: action.payload };
    
    case ACTIONS.SET_RECENT_SEARCHES:
      return { ...state, recentSearches: action.payload };
    
    case ACTIONS.SET_NOTIFICATIONS:
      return { ...state, notifications: action.payload };
    
    case ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };
    
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };
    
    default:
      return state;
  }
};

// Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from AsyncStorage on app start
  useEffect(() => {
    loadAppData();
  }, []);

  // Save data to AsyncStorage when state changes
  useEffect(() => {
    saveAppData();
  }, [state.favorites, state.recentSearches, state.selectedLocation]);

  const loadAppData = async () => {
    try {
      dispatch({ type: ACTIONS.SET_LOADING, payload: true });
      
      const [favorites, recentSearches, location] = await Promise.all([
        AsyncStorage.getItem('favorites'),
        AsyncStorage.getItem('recentSearches'),
        AsyncStorage.getItem('selectedLocation'),
      ]);

      if (favorites) {
        dispatch({ type: ACTIONS.SET_FAVORITES, payload: JSON.parse(favorites) });
      }
      
      if (recentSearches) {
        dispatch({ type: ACTIONS.SET_RECENT_SEARCHES, payload: JSON.parse(recentSearches) });
      }
      
      if (location) {
        dispatch({ type: ACTIONS.SET_LOCATION, payload: JSON.parse(location) });
      }
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
    } finally {
      dispatch({ type: ACTIONS.SET_LOADING, payload: false });
    }
  };

  const saveAppData = async () => {
    try {
      await Promise.all([
        AsyncStorage.setItem('favorites', JSON.stringify(state.favorites)),
        AsyncStorage.setItem('recentSearches', JSON.stringify(state.recentSearches)),
        AsyncStorage.setItem('selectedLocation', JSON.stringify(state.selectedLocation)),
      ]);
    } catch (error) {
      console.error('Error saving app data:', error);
    }
  };

  // Action creators
  const setUser = (user) => {
    dispatch({ type: ACTIONS.SET_USER, payload: user });
  };

  const setLocation = (location) => {
    dispatch({ type: ACTIONS.SET_LOCATION, payload: location });
  };

  const addFavorite = (providerId) => {
    if (!state.favorites.includes(providerId)) {
      dispatch({ type: ACTIONS.ADD_FAVORITE, payload: providerId });
    }
  };

  const removeFavorite = (providerId) => {
    dispatch({ type: ACTIONS.REMOVE_FAVORITE, payload: providerId });
  };

  const addRecentSearch = (search) => {
    dispatch({ type: ACTIONS.ADD_RECENT_SEARCH, payload: search });
  };

  const setNotifications = (notifications) => {
    dispatch({ type: ACTIONS.SET_NOTIFICATIONS, payload: notifications });
  };

  const setLoading = (loading) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: ACTIONS.SET_ERROR, payload: error });
  };

  const value = {
    ...state,
    setUser,
    setLocation,
    addFavorite,
    removeFavorite,
    addRecentSearch,
    setNotifications,
    setLoading,
    setError,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
