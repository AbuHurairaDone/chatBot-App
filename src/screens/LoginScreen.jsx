import React from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import api from '../api/api';
import { authPending, authSuccess, authFailure } from '../store/authSlice';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Too short').required('Required'),
});

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const auth = useSelector((s) => s.auth);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={async (values, { setSubmitting, setErrors }) => {
          setSubmitting(true);
          dispatch(authPending());
        //   console.warn('Attempting login with:', values);
          try {
            console.log('Sending login request with:', values);
            const res = await api.post('/login', values);
            console.log('Login response:', res.data);

            dispatch(authSuccess(res.data));

            setSubmitting(false);
            // navigation.replace('Home'); 
          } catch (err) {
            const message = err.response?.data?.message || err.message || 'Login failed';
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
            {auth.error && !errors.general && <Text style={[styles.error, {backgroundColor:'yellow'}]}>{auth.error}</Text>}

            {isSubmitting ? (
              <ActivityIndicator />
            ) : (
              <Button title="Login" onPress={handleSubmit} />
            )}

            <View style={styles.row}>
              <Text>Don't have an account?</Text>
              <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
                {' '}
                Register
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
  error: { color: 'red', marginBottom: 8, },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 12 },
  link: { color: '#007AFF', marginLeft: 6 },
});
