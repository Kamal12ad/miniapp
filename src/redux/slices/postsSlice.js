import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
      await AsyncStorage.setItem('cachedPosts', JSON.stringify(response.data));
      return response.data;
    } catch (error) {
      const cachedPosts = await AsyncStorage.getItem('cachedPosts');
      if (cachedPosts) {
        return rejectWithValue({ data: JSON.parse(cachedPosts), isOffline: true });
      }
      return rejectWithValue({ error: error.message });
    }
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [],
    loading: false,
    error: null,
    isOfflineData: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
        state.isOfflineData = false;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        if (action.payload && action.payload.isOffline) {
          state.posts = action.payload.data;
          state.isOfflineData = true;
          state.error = null;
        } else {
          state.error = action.payload ? action.payload.error : 'Failed to fetch posts';
        }
      });
  },
});

export default postsSlice.reducer;
