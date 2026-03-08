import { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { getUserProfile, updateUserProfile } from '../services/userService';

const MyProfile = () => {
  const { user, setUser } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    country: '',
    interestedCountries: [],
    preferredCourses: []
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        phone: user.profile?.phone || '',
        country: user.profile?.country || '',
        interestedCountries: user.profile?.interestedCountries || [],
        preferredCourses: user.profile?.preferredCourses || []
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await updateUserProfile({
        name: formData.name,
        profile: {
          phone: formData.phone,
          country: formData.country,
          interestedCountries: formData.interestedCountries,
          preferredCourses: formData.preferredCourses
        }
      });

      setUser(response.user);
      setIsEdit(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg flex flex-col gap-2 text-sm">
      <img className="w-36 rounded" src={user?.profilePic || '/default-avatar.png'} alt="Profile" />

      {isEdit ? (
        <form onSubmit={handleSubmit}>
          <input
            className="bg-gray-50 text-3xl font-medium max-w-60 mt-4 border px-2 py-1"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <div className="mt-4">
            <p className="text-neutral-500">Contact Information</p>
            <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
              <p className="font-medium">Email:</p>
              <p className="text-blue-500">{user?.email}</p>

              <p className="font-medium">Phone:</p>
              <input
                className="bg-gray-100 max-w-52 px-2 py-1"
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />

              <p className="font-medium">Country:</p>
              <input
                className="bg-gray-100 max-w-52 px-2 py-1"
                type="text"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button
              type="submit"
              disabled={loading}
              className="border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Information'}
            </button>
            <button
              type="button"
              onClick={() => setIsEdit(false)}
              className="border border-gray-500 px-8 py-2 rounded-full hover:bg-gray-500 hover:text-white transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div>
          <p className="font-medium text-3xl text-neutral-800 mt-4">{user?.name}</p>

          <div className="mt-4">
            <p className="text-neutral-500 underline">Contact Information</p>
            <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700">
              <p className="font-medium">Email:</p>
              <p className="text-blue-500">{user?.email}</p>

              <p className="font-medium">Phone:</p>
              <p>{user?.profile?.phone || 'Not provided'}</p>

              <p className="font-medium">Country:</p>
              <p>{user?.profile?.country || 'Not provided'}</p>

              <p className="font-medium">Role:</p>
              <p className="capitalize">{user?.role}</p>
            </div>
          </div>

          <button
            onClick={() => setIsEdit(true)}
            className="border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all mt-6"
          >
            Edit
          </button>
        </div>
      )}
    </div>
  );
};

export default MyProfile;