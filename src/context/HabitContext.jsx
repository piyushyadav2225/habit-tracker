import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const HabitContext = createContext(null);

const DEFAULT_HABITS = [
  { id: 'gym', name: 'Gym Workout', icon: '💪', color: '#e74c3c', treeType: 'oak', unit: 'sessions' },
  { id: 'study', name: 'Study Session', icon: '📚', color: '#3498db', treeType: 'pine', unit: 'sessions' },
  { id: 'reading', name: 'Daily Reading', icon: '📖', color: '#9b59b6', treeType: 'cherry', unit: 'pages' },
  { id: 'meditation', name: 'Meditation', icon: '🧘', color: '#1abc9c', treeType: 'bonsai', unit: 'minutes' },
  { id: 'screentime', name: 'Low Screen Time', icon: '📵', color: '#f39c12', treeType: 'cactus', unit: 'days' },
];

export function HabitProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('grove_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [habitsData, setHabitsData] = useState(() => {
    const saved = localStorage.getItem('grove_habits');
    if (saved) return JSON.parse(saved);
    const initial = {};
    DEFAULT_HABITS.forEach(h => {
      initial[h.id] = { streak: 0, lastChecked: null, history: [], notes: '' };
    });
    return initial;
  });

  useEffect(() => {
    if (user) localStorage.setItem('grove_user', JSON.stringify(user));
    else localStorage.removeItem('grove_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('grove_habits', JSON.stringify(habitsData));
  }, [habitsData]);

  const login = useCallback((username, password) => {
    const users = JSON.parse(localStorage.getItem('grove_users') || '{}');
    if (users[username] && users[username] === password) {
      setUser({ username });
      return true;
    }
    return false;
  }, []);

  const signup = useCallback((username, password) => {
    const users = JSON.parse(localStorage.getItem('grove_users') || '{}');
    if (users[username]) return false;
    users[username] = password;
    localStorage.setItem('grove_users', JSON.stringify(users));
    setUser({ username });
    return true;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const checkInHabit = useCallback((habitId) => {
    const today = new Date().toDateString();
    setHabitsData(prev => {
      const habit = prev[habitId];
      if (habit.lastChecked === today) return prev;
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const wasYesterday = habit.lastChecked === yesterday.toDateString();
      const newStreak = wasYesterday ? habit.streak + 1 : 1;
      return {
        ...prev,
        [habitId]: {
          ...habit,
          streak: newStreak,
          lastChecked: today,
          history: [...habit.history, { date: today, streak: newStreak }].slice(-30),
        }
      };
    });
  }, []);

  const updateNotes = useCallback((habitId, notes) => {
    setHabitsData(prev => ({ ...prev, [habitId]: { ...prev[habitId], notes } }));
  }, []);

  const resetHabit = useCallback((habitId) => {
    setHabitsData(prev => ({
      ...prev,
      [habitId]: { streak: 0, lastChecked: null, history: [], notes: '' }
    }));
  }, []);

  const totalStreak = useMemo(() =>
    Object.values(habitsData).reduce((sum, h) => sum + h.streak, 0),
    [habitsData]
  );

  const isCheckedToday = useCallback((habitId) => {
    return habitsData[habitId]?.lastChecked === new Date().toDateString();
  }, [habitsData]);

  return (
    <HabitContext.Provider value={{
      user, login, signup, logout,
      habits: DEFAULT_HABITS,
      habitsData,
      checkInHabit,
      updateNotes,
      resetHabit,
      totalStreak,
      isCheckedToday,
    }}>
      {children}
    </HabitContext.Provider>
  );
}

export const useHabit = () => useContext(HabitContext);
