import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="intro"
       screenOptions={{
        headerShown: false,
      }}
      />
      <Stack.Screen
        name="signin"
        screenOptions={{
        headerShown: false,
      }}
      />
      <Stack.Screen
        name="login"
        options={{
          title: null,
        }}
        screenOptions={{
        headerShown: false,}}
      />
      <Stack.Screen
        name="home"
        options={{
            title: null,
        }}
        screenOptions={{
        headerShown: false,}}
      />
      <Stack.Screen
      name="processando"
        options={{
            title: null,
        }}
        screenOptions={{
        headerShown: false,}}
      />

      
    </Stack>
  );
}