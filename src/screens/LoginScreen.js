import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Keyboard,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import { Text, HelperText, useTheme } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { login } from '../redux/slices/authSlice';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { theme } from '../theme';

const LoginScreen = () => {
  const dispatch = useDispatch();

  const [phone, setPhone] = useState('');
  const [storedPhone, setStoredPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(0);
  const [error, setError] = useState('');

  const isValidPhone = phone.length === 10;
  
  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleSendOtp = () => {
    if (isValidPhone) {
      setStoredPhone(phone);
      setOtpSent(true);
      setTimer(30);
      setError('');
      setPhone('');
      Keyboard.dismiss();
      console.log('OTP Sent');
    }
  };

  const handleLogin = () => {
    if (otp === '1234') {
      dispatch(login({ name: 'User', phone: storedPhone }));
    } else {
      setError('Invalid OTP. Please enter 1234.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="lock" size={60} color="#4CAF50" />
        </View>

        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>
          Please enter your phone number to{'\n'}receive a verification code.
        </Text>

        {!otpSent ? (
          <>
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons
                name="phone-outline"
                size={20}
                color="#666"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.textInput}
                placeholder="Enter Phone Number"
                placeholderTextColor="#666"
                value={phone}
                onChangeText={setPhone}
                keyboardType="number-pad"
                maxLength={10}
              />
            </View>

            <TouchableOpacity
              style={[
                styles.sendButton,
                !isValidPhone && styles.disabledButton,
              ]}
              onPress={handleSendOtp}
              disabled={!isValidPhone}
            >
              <Text
                style={[
                  styles.sendButtonText,
                  { color: !isValidPhone ? '#fff' : '#000' },
                ]}
              >
                Send OTP
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.label}>Enter OTP</Text>
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons
                name="lock-outline"
                size={20}
                color="#666"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.textInput}
                placeholder="Enter 4-digit code"
                placeholderTextColor="#666"
                value={otp}
                onChangeText={setOtp}
                keyboardType="numeric"
                maxLength={4}
              />
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity
              style={[
                styles.sendButton,
                otp.length !== 4 && styles.disabledButton,
              ]}
              onPress={handleLogin}
              disabled={otp.length !== 4}
            >
              <Text
                style={[
                  styles.sendButtonText,
                  { color: otp.length !== 4 ? '#fff' : '#000' },
                ]}
              >
                Login
              </Text>
            </TouchableOpacity>

            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>Didn't receive code? </Text>
              <TouchableOpacity onPress={handleSendOtp} disabled={timer > 0}>
                <Text
                  style={[styles.resendLink, timer > 0 && styles.disabledText]}
                >
                  {timer > 0 ? `Resend in ${timer}s` : 'Resend'}
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    minHeight: '100%',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 40,
    backgroundColor: '#2d4a2d',
    width: 100,
    height: 100,
    borderRadius: 20,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  label: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 12,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.textBox,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.background,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingVertical: 16,
    backgroundColor: theme.colors.textBox,
  },
  sendButton: {
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  disabledButton: {
    backgroundColor: '#333',
  },
  sendButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#444',
  },
  dividerText: {
    color: '#999',
    fontSize: 12,
    marginHorizontal: 16,
    fontWeight: '500',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  socialButton: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#444',
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  errorText: {
    color: '#f44336',
    fontSize: 14,
    marginBottom: 16,
  },
  resendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  resendText: {
    color: '#999',
    fontSize: 14,
  },
  resendLink: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '500',
  },
  disabledText: {
    color: '#666',
  },
});

export default LoginScreen;
