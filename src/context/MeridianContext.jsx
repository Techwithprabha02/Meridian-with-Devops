import { createContext, useContext, useEffect, useState } from 'react';

const MeridianContext = createContext(null);

const STORAGE_KEYS = {
  SAVED_JOBS: 'meridian_saved_jobs',
  SAVED_INTERNSHIPS: 'meridian_saved_internships',
  CURRENT_USER: 'meridian_current_user',
  REGISTERED_USERS: 'meridian_registered_users',
  PREFERENCES: 'meridian_preferences'
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function MeridianProvider({ children }) {
  const [savedJobIds, setSavedJobIds] = useState(() =>
    readStorage(STORAGE_KEYS.SAVED_JOBS, [])
  );
  const [savedInternshipIds, setSavedInternshipIds] = useState(() =>
    readStorage(STORAGE_KEYS.SAVED_INTERNSHIPS, [])
  );
  const [currentUser, setCurrentUser] = useState(() =>
    readStorage(STORAGE_KEYS.CURRENT_USER, null)
  );
  const [preferences, setPreferences] = useState(() =>
    readStorage(STORAGE_KEYS.PREFERENCES, { lastSearchQuery: '', lastLocation: '' })
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.SAVED_JOBS, JSON.stringify(savedJobIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedJobIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.SAVED_INTERNSHIPS,
        JSON.stringify(savedInternshipIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [savedInternshipIds]);

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      }
    } catch {
      // Ignore storage errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(preferences));
    } catch {
      // Ignore storage errors
    }
  }, [preferences]);

  const toggleSaveJob = (jobId) => {
    setSavedJobIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const toggleSaveInternship = (internshipId) => {
    setSavedInternshipIds((prev) =>
      prev.includes(internshipId)
        ? prev.filter((id) => id !== internshipId)
        : [...prev, internshipId]
    );
  };

  const clearAllSaved = () => {
    setSavedJobIds([]);
    setSavedInternshipIds([]);
  };

  const isJobSaved = (jobId) => savedJobIds.includes(jobId);
  const isInternshipSaved = (internshipId) => savedInternshipIds.includes(internshipId);

  const registerUser = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const existingUsers = readStorage(STORAGE_KEYS.REGISTERED_USERS, []);
    const alreadyExists = existingUsers.some((u) => u.email === normalizedEmail);
    if (alreadyExists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password
    };
    const nextUsers = [...existingUsers, newUser];
    window.localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(nextUsers));
    const publicUser = { id: newUser.id, name: newUser.name, email: newUser.email };
    setCurrentUser(publicUser);
    return { ok: true, user: publicUser };
  };

  const loginUser = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const existingUsers = readStorage(STORAGE_KEYS.REGISTERED_USERS, []);
    const matched = existingUsers.find((u) => u.email === normalizedEmail);

    if (matched) {
      if (matched.password !== password) {
        return { ok: false, error: 'Incorrect password for this account.' };
      }
      const publicUser = { id: matched.id, name: matched.name, email: matched.email };
      setCurrentUser(publicUser);
      return { ok: true, user: publicUser };
    }

    // Allow simulated demo sign-in for first-time visitors without forcing signup first
    const inferredName = normalizedEmail.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName =
      inferredName.charAt(0).toUpperCase() + inferredName.slice(1) || 'Meridian Member';
    const demoUser = {
      id: `demo-${Date.now()}`,
      name: formattedName,
      email: normalizedEmail
    };
    setCurrentUser(demoUser);
    return { ok: true, user: demoUser };
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  const totalSavedCount = savedJobIds.length + savedInternshipIds.length;

  return (
    <MeridianContext.Provider
      value={{
        savedJobIds,
        savedInternshipIds,
        totalSavedCount,
        toggleSaveJob,
        toggleSaveInternship,
        clearAllSaved,
        isJobSaved,
        isInternshipSaved,
        currentUser,
        registerUser,
        loginUser,
        logoutUser,
        preferences,
        setPreferences
      }}
    >
      {children}
    </MeridianContext.Provider>
  );
}

export function useMeridian() {
  const ctx = useContext(MeridianContext);
  if (!ctx) {
    throw new Error('useMeridian must be used within a MeridianProvider');
  }
  return ctx;
}
