import api from './api';

// Get User Profile
export const getUserProfile = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

// Update User Profile
export const updateUserProfile = async (profileData) => {
  const response = await api.put('/users/profile', profileData);
  return response.data;
};

// Save University
export const saveUniversity = async (universityId) => {
  const response = await api.post('/users/save-university', { universityId });
  return response.data;
};

// Get Saved Universities
export const getSavedUniversities = async () => {
  const response = await api.get('/users/saved-universities');
  return response.data;
};

// Remove Saved University
export const removeSavedUniversity = async (universityId) => {
  const response = await api.delete(`/users/save-university/${universityId}`);
  return response.data;
};

// Delete Account
export const deleteUserAccount = async () => {
  const response = await api.delete('/auth/delete');
  return response.data;
};