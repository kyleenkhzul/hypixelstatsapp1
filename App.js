import * as React from 'react';

// import statements for stack navigation
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import 'react-native-gesture-handler';

// import statements for stack screens
import BedWars from './app/navigation/screens/games/BedWars';
import BuildBattle from './app/navigation/screens/games/BuildBattle';
import Skywars from './app/navigation/screens/games/Skywars';
import PlayerResult from './app/navigation/screens/PlayerResult';
import MurderMystery from './app/navigation/screens/games/MurderMystery';
import BlitzSG from './app/navigation/screens/games/BlitzSG';
import TNTGames from './app/navigation/screens/games/TNTGames';
import UHC from './app/navigation/screens/games/UHC';

// import statements for tab navigation screens
import HomeScreen from './app/navigation/screens/HomeScreen';
import AboutScreen from './app/navigation/screens/AboutScreen';

// constants for tab and stack
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// import statements for tab icons
import { MaterialCommunityIcons } from '@expo/vector-icons';

// import statement for fonts
import {useFonts} from 'expo-font';
import colors from './app/config/colors';

function Home() {
  return(
    <Tab.Navigator
      initialRouteName='Home'
      screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color,}) => {
        let iconName;

        if (route.name == 'Home') {
          iconName = focused ? 'account-search' : 'account-search-outline';
        } else if (route.name == 'About') {
          iconName = focused ? 'information' : 'information-outline';
        }
        return <MaterialCommunityIcons name={iconName} size={28} color={color} />;
      },
      tabBarActiveTintColor: 'green',
      tabBarInactiveTintColor: 'black',
      tabBarLabelStyle: {fontSize: 16},
      tabBarStyle: {height: 100, backgroundColor: colors.appGreen},
    })}  
    >
      <Tab.Screen
        name = "Home"
        component = {HomeScreen}
        options = {{headerShown: false}}
      />
      <Tab.Screen
        name = "About"
        component = {AboutScreen}
        options = {{headerShown: false}}
      />
    </Tab.Navigator>
  );
}

function App() {
  const[fontsLoaded] = useFonts({
    'minecraft': require('./app/assets/fonts/minecraft.ttf'),
  });
  
  return(
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name = "Home Screen"
          component = {Home}
          options = {{headerShown: false}}
        />
        <Stack.Screen
          name = "Player Result"
          component = {PlayerResult}
          options = {{ headerBackTitleVisible: false, headerTintColor: 'black',headerStyle: {
            backgroundColor: colors.appGreen
          }}}
        />
        <Stack.Screen
          name = "Bed Wars"
          component = {BedWars}
          options = {{ headerBackTitleVisible: false, headerTintColor: 'black',headerStyle: {
            backgroundColor: colors.appGreen
          }}}
        />
        <Stack.Screen
          name = "Build Battle"
          component = {BuildBattle}
          options = {{ headerBackTitleVisible: false, headerTintColor: 'black',headerStyle: {
            backgroundColor: colors.appGreen
          }}}
        />
        <Stack.Screen
          name = "Skywars"
          component = {Skywars}
          options = {{ headerBackTitleVisible: false, headerTintColor: 'black',headerStyle: {
            backgroundColor: colors.appGreen
          }}}
        />
        <Stack.Screen
          name = "Murder Mystery"
          component = {MurderMystery}
          options = {{ headerBackTitleVisible: false, headerTintColor: 'black',headerStyle: {
            backgroundColor: colors.appGreen
          }}}
        />
         <Stack.Screen
          name = "Blitz SG"
          component = {BlitzSG}
          options = {{ headerBackTitleVisible: false, headerTintColor: 'black',headerStyle: {
            backgroundColor: colors.appGreen
          }}}
        />
         <Stack.Screen
          name = "UHC"
          component = {UHC}
          options = {{ headerBackTitleVisible: false, headerTintColor: 'black',headerStyle: {
            backgroundColor: colors.appGreen
          }}}
        />
         <Stack.Screen
          name = "TNT Games"
          component = {TNTGames}
          options = {{ headerBackTitleVisible: false, headerTintColor: 'black',headerStyle: {
            backgroundColor: colors.appGreen
          }}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;