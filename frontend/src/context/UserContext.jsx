import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Narayan',
    email: 'narayan@example.com',
    address: '123 Fresh Lane, Green Valley, CA 94016',
    phone: '+91 (555) 123-4567'
  });
  const [isLoading, setIsLoading] = useState(false);

  // Sync with localStorage so the user profile modifications are saved
  useEffect(() => {
    const savedUser = localStorage.getItem('freshcart_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to parse cached user profile', e);
      }
    }
  }, []);

  const updateUserProfile = (updatedDetails) => {
    const newUser = { ...user, ...updatedDetails };
    setUser(newUser);
    localStorage.setItem('freshcart_user', JSON.stringify(newUser));
  };

  return (
    <UserContext.Provider value={{ user, isLoading, updateUserProfile }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
