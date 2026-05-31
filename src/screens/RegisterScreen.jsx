import React from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import api from '../api/api';
import { authPending, authSuccess, authFailure } from '../store/authSlice';
import { showRegisterNotification } from '../services/notificationService';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Too short').required('Required'),
});

export default function RegisterScreen({ navigation }) {
  const dispatch = useDispatch();
  const auth = useSelector((s) => s.auth);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={RegisterSchema}
        onSubmit={async (values, { setSubmitting, setErrors }) => {
          setSubmitting(true);
          dispatch(authPending());
          try {
            const res = await api.post('/register', values);
            console.log('Registration response:', res.data);
            await showRegisterNotification(values.name);
            setSubmitting(false);
            navigation.replace('Login');
          } catch (err) {
            const message = err.response?.data?.message || err.message || 'Registration failed';
            dispatch(authFailure(message));
            setSubmitting(false);
            setErrors({ general: message });
          }
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
          <View>
            <TextInput
              style={styles.input}
              placeholder="Name"
              onChangeText={handleChange('name')}
              onBlur={handleBlur('name')}
              value={values.name}
            />
            {errors.name && touched.name && <Text style={styles.error}>{errors.name}</Text>}

            <TextInput
              style={styles.input}
              placeholder="Email"
              autoCapitalize="none"
              keyboardType="email-address"
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              value={values.email}
            />
            {errors.email && touched.email && <Text style={styles.error}>{errors.email}</Text>}

            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              value={values.password}
            />
            {errors.password && touched.password && <Text style={styles.error}>{errors.password}</Text>}

            {errors.general && <Text style={styles.error}>{errors.general}</Text>}
            {auth.error && !errors.general && <Text style={styles.error}>{auth.error}</Text>}

            {isSubmitting ? (
              <ActivityIndicator />
            ) : (
              <Button title="Register" onPress={handleSubmit} />
            )}

            <View style={styles.row}>
              <Text>Already have an account?</Text>
              <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
                {' '}
                Login
              </Text>
            </View>
          </View>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 8 },
  error: { color: 'red', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 12 },
  link: { color: '#007AFF', marginLeft: 6 },
});
