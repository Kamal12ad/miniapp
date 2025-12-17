import React, { useEffect, useCallback, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  StatusBar,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { Card, Text, ActivityIndicator, useTheme } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from '../redux/slices/postsSlice';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';

const PostsScreen = () => {
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const theme = useTheme();
  const dispatch = useDispatch();
  const { posts, loading, error, isOfflineData } = useSelector(
    state => state.posts,
  );

  const loadPosts = useCallback(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useEffect(() => {
    if (isOfflineData || error) {
      setShowOfflineModal(true);
    }
  }, [isOfflineData, error]);

  const renderItem = ({ item }) => (
    <Card
      style={[styles.card, { backgroundColor: theme.colors.cardBackground }]}
      mode="elevated"
    >
      <Card.Content>
        <Text
          variant="titleMedium"
          style={[styles.title, { color: theme.colors.white }]}
        >
          {item.title}
        </Text>
        <Text
          variant="bodyMedium"
          numberOfLines={3}
          style={{ color: theme.colors.textLight }}
        >
          {item.body}
        </Text>
      </Card.Content>
    </Card>
  );

  if (loading && posts.length === 0) {
    return (
      <SafeAreaView
        style={[styles.center, { backgroundColor: theme.colors.primary }]}
      >
        <ActivityIndicator size="large" color="#fff" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.primary }]}
      edges={['top', 'left', 'right']}
    >
      {/* <StatusBar barStyle="dark-content" backgroundColor={theme.colors.text} /> */}
      <Text
        variant="titleMedium"
        style={[
          styles.title,
          {
            color: theme.colors.text,
            marginHorizontal: 15,
            marginTop: 15,
            fontSize: 24,
          },
        ]}
      >
        Trending Post
      </Text>
      <Modal
        visible={showOfflineModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowOfflineModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <MaterialCommunityIcons
                name={isOfflineData ? 'wifi-off' : 'alert-circle'}
                size={24}
                color={isOfflineData ? '#ff9800' : '#f44336'}
              />
              <Text style={styles.modalTitle}>
                {isOfflineData ? 'Offline Mode' : 'Connection Error'}
              </Text>
              <TouchableOpacity
                onPress={() => setShowOfflineModal(false)}
                style={styles.closeButton}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={20}
                  color={theme.colors.white}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalMessage}>
              {isOfflineData
                ? 'You are offline. Showing cached data.'
                : error || 'Something went wrong.'}
            </Text>
            {!isOfflineData && (
              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => {
                  loadPosts();
                  setShowOfflineModal(false);
                }}
              >
                <Text style={styles.retryButtonText}>Retry</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>

      <FlatList
        data={posts}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadPosts} />
        }
        ListEmptyComponent={
          !loading && <Text style={styles.emptyText}>No posts available</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    opacity: 0.5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 12,
    padding: 20,
    margin: 20,
    minWidth: 380,
    minHeight: 170,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.white,
    flex: 1,
    marginLeft: 12,
  },
  closeButton: {
    padding: 4,
  },
  modalMessage: {
    fontSize: 14,
    color: theme.colors.white,
    marginBottom: 16,
    lineHeight: 20,
  },
  retryButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'flex-end',
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default PostsScreen;
