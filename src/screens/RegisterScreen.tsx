import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { AuthForm } from '../components/AuthForm';
import { getErrorMessage, useAuth } from '../context/AuthContext';
import { AuthStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setIsSubmitting(true);

    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthForm
      title="Register"
      fields={[
        {
          label: 'Name',
          value: name,
          onChangeText: setName,
          autoCapitalize: 'words',
        },
        {
          label: 'Email',
          value: email,
          onChangeText: setEmail,
          keyboardType: 'email-address',
        },
        {
          label: 'Password',
          value: password,
          onChangeText: setPassword,
          secureTextEntry: true,
        },
      ]}
      submitLabel="Create account"
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      error={error}
      footer={
        <TouchableOpacity
          style={styles.link}
          onPress={() => navigation.navigate('Login')}
          disabled={isSubmitting}
        >
          <Text style={styles.linkText}>
            Already have an account?{' '}
            <Text style={styles.linkBold}>Login</Text>
          </Text>
        </TouchableOpacity>
      }
    />
  );
}

const styles = StyleSheet.create({
  link: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#444',
    fontSize: 15,
  },
  linkBold: {
    color: '#2563eb',
    fontWeight: '600',
  },
});
