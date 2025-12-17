import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  TouchableOpacity,
} from 'react-native';
import { Text, Switch, Avatar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { theme } from '../theme';

const SettingsScreen = () => {
  const [notifications, setNotifications] = useState(true);
  const [faceId, setFaceId] = useState(true);
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth?.user);
  const email = useSelector(state => state.auth?.email);

  const settingsGroups = [
    {
      title: 'ACCOUNT SECURITY',
      items: [
        {
          icon: 'lock-outline',
          title: 'Change Password',
          type: 'nav',
          color: '#4CAF50',
        },
        {
          icon: 'shield-check-outline',
          title: 'Two-Factor Auth',
          subtitle: 'Enabled via SMS',
          type: 'nav',
          color: '#4CAF50',
        },
        {
          icon: 'face-recognition',
          title: 'Face ID Login',
          type: 'switch',
          value: faceId,
          onToggle: setFaceId,
          color: '#4CAF50',
        },
      ],
    },
    {
      title: 'PREFERENCES',
      items: [
        {
          icon: 'bell-outline',
          title: 'Push Notifications',
          type: 'switch',
          value: notifications,
          onToggle: setNotifications,
          color: '#4CAF50',
        },
        {
          icon: 'web',
          title: 'Language',
          subtitle: 'English (US)',
          type: 'nav',
          color: '#4CAF50',
        },
        {
          icon: 'moon-waning-crescent',
          title: 'Appearance',
          subtitle: 'Dark Mode',
          type: 'nav',
          color: '#4CAF50',
        },
      ],
    },
    {
      title: 'SUPPORT',
      items: [
        {
          icon: 'help-circle-outline',
          title: 'Help Center',
          type: 'external',
          color: '#4CAF50',
        },
        {
          icon: 'shield-account-outline',
          title: 'Privacy Policy',
          type: 'nav',
          color: '#4CAF50',
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {settingsGroups.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{group.title}</Text>
            {group.items.map((item, itemIndex) => (
              <TouchableOpacity
                key={itemIndex}
                style={styles.item}
                disabled={item.type === 'switch'}
              >
                <View style={styles.itemLeft}>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={24}
                    color={item.color}
                  />
                  <View style={styles.itemContent}>
                    <Text style={styles.itemTitle}>{item.title}</Text>
                    {item.subtitle && (
                      <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                    )}
                  </View>
                </View>
                {item.type === 'switch' ? (
                  <Switch value={item.value} onValueChange={item.onToggle} />
                ) : item.type === 'external' ? (
                  <MaterialCommunityIcons
                    name="open-in-new"
                    size={20}
                    color="#fff"
                  />
                ) : (
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={20}
                    color="#fff"
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => dispatch(logout())}
        >
          <MaterialCommunityIcons name="logout" size={20} color="#f44336" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  section: {
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginLeft: 20,
    marginBottom: 16,
    letterSpacing: 1,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    backgroundColor: theme.colors.cardBackground,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemContent: {
    flex: 1,
    marginLeft: 16,
  },
  itemTitle: {
    fontSize: 16,
    color: '#fff',
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginTop: 32,
    marginHorizontal: 20,

  },
  logoutText: {
    color: '#f44336',
    fontSize: 16,
    marginLeft: 8,
  },
});

export default SettingsScreen;
