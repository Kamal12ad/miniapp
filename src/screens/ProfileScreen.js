import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Avatar, Button, useTheme } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { theme } from '../theme';

const ProfileScreen = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const email = useSelector(state => state.auth.email);

  const menuItems = [
    {
      icon: 'account-edit',
      title: 'Edit Profile',
      subtitle: 'Update your information',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Avatar.Text
            size={100}
            label={user?.name ? user.name[0].toUpperCase() : 'U'}
            style={styles.avatar}
          />
          <View style={{ marginLeft: 20 }}>
            <Text style={styles.name}>{user?.name || 'User Name'}</Text>
            <Text style={styles.email}>{user?.phone || 92932412}</Text>
          </View>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <View style={styles.menuIcon}>
                <MaterialCommunityIcons
                  name={item.icon}
                  size={24}
                  color="#fff"
                />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <MaterialCommunityIcons
                name="chevron-right"
                size={20}
                color="#fff"
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.logoutContainer}>
          <Button
            mode="contained"
            onPress={() => dispatch(logout())}
            icon="logout"
            buttonColor={theme.colors.background}
            textColor={theme.colors.black}
            style={styles.logoutButton}
          >
            Logout
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  header: {
    // alignItems: 'center',
    padding: 32,
    backgroundColor: theme.colors.primary,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  avatar: {
    backgroundColor: '#4CAF50',
  },
  name: {
    marginTop: 16,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  email: {
    marginTop: 4,
    fontSize: 16,
    color: theme.colors.textLight,
  },
  menuContainer: {
    backgroundColor: theme.colors.cardBackground,
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    // borderBottomWidth: 1,
    // borderBottomColor: theme.colors.textLight,
  },
  menuIcon: {
    width: 40,
    alignItems: 'center',
  },
  menuContent: {
    flex: 1,
    marginLeft: 12,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
    color: theme.colors.text,
  },
  menuSubtitle: {
    fontSize: 14,
    color: theme.colors.text,
    marginTop: 2,
  },
  logoutContainer: {
    padding: 16,
    marginTop: 24,
  },
  logoutButton: {
    paddingVertical: 8,
  },
});

export default ProfileScreen;
