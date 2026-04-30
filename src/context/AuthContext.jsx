import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('shoptera_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading] = useState(false);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password.length >= 6) {
          const userData = {
            email,
            name: email.split('@')[0],
            pincode: '110001',
            avatar: null,
          };
          setUser(userData);
          localStorage.setItem('shoptera_user', JSON.stringify(userData));
          resolve(userData);
        } else {
          reject(new Error('Invalid email or password (min 6 characters)'));
        }
      }, 800);
    });
  };

  const signup = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (name && email && password.length >= 6) {
          const userData = { email, name, pincode: '110001', avatar: null };
          setUser(userData);
          localStorage.setItem('shoptera_user', JSON.stringify(userData));
          resolve(userData);
        } else {
          reject(new Error('Please fill all fields. Password must be at least 6 characters.'));
        }
      }, 800);
    });
  };

  const forgotPassword = (email) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ message: `Password reset link sent to ${email}` });
      }, 800);
    });
  };

  const updatePincode = (pincode) => {
    const updated = { ...user, pincode };
    setUser(updated);
    localStorage.setItem('shoptera_user', JSON.stringify(updated));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('shoptera_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, forgotPassword, logout, updatePincode, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
