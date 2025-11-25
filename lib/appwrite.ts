import { Account, Avatars, Client, OAuthProvider } from 'react-native-appwrite';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

export const config = {
  platform: 'com.jsm.restate',
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
};

export const client = new Client()
  .setEndpoint(config.endpoint)
  .setProject(config.projectId)
  .setPlatform(config.platform);

export const avatar = new Avatars(client);
export const account = new Account(client);

export async function login() {
  try {
    const redirectUri = Linking.createURL('/');

    // Request OAuth token from Appwrite
    const response = await account.createOAuth2Token(
      OAuthProvider.Google,
      redirectUri
    );

    if (!response) {
      throw new Error('Failed to start OAuth login');
    }

    // Launch browser for authentication
    const browserResult = await WebBrowser.openAuthSessionAsync(
      response.toString(),
      redirectUri
    );

    // Ensure response was successful
    if (browserResult.type !== 'success' || !browserResult.url) {
      throw new Error('User cancelled or login failed');
    }

    // Parse returned callback url
    const url = new URL(browserResult.url);

    const secret = url.searchParams.get('secret') ?? undefined;
    const userId = url.searchParams.get('userId') ?? undefined;

    if (!secret || !userId) {
      throw new Error('Invalid login callback data');
    }

    // Complete login session
    const session = await account.createSession(userId, secret);

    if (!session) {
      throw new Error('Failed to create a session');
    }

    return true;
  } catch (error) {
    console.log('Login Error:', error);
    return false;
  }
}

export async function logout() {
  try {
    await account.deleteSession('current');
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function getUser() {
  try {
    const response = await account.get()

    if(response.$id) {
      const userAvatar = avatar.getInitials(response.name);
      
      return {
        ...response,
        avatar: userAvatar.toString()
      }
    }
    return response;
  } catch (error) {
    console.error(error);
    
  }
}


// import { Account, Avatars, Client, OAuthProvider } from 'react-native-appwrite';
// import * as Linking from 'expo-linking';
// import * as WebBrowser from 'expo-web-browser';

// export const config = {
//   platform: 'com.jsm.restate',
//   endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
//   projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
// }

// export const client = new Client();

// client
//       .setEndpoint(config.endpoint!)
//       .setProject(config.projectId!)
//       .setPlatform(config.platform!)

// export const avatar = new Avatars(client);
// export const account = new Account(client);

// export async function login() {
//   try {
//     const redirectUri = Linking.createURL('/')

//     const response = await account.createOAuth2Token(OAuthProvider.Google, redirectUri);
//     if(!response) throw new Error('Failed to login')
    
//     const browserResult = await WebBrowser.openAuthSessionAsync(response.toString(), redirectUri);

//     if(browserResult.type ===! 'success') {
//       throw new Error('Failed to login')
//     }

//     const url = new URL(browserResult.url);

//     const secret = url.searchParams.get('secret')?.toString();
//     const userId = url.searchParams.get('userId')?.toString();

//     if(!secret || !userId) throw new Error('Failed to login');

//     const session = await account.createSession(userId, secret);

//     if(!session) throw new Error('Failed to create a session');
    
//     return true;
//   } catch (error) {
//     console.log(error);
//     return false;
//   }
// }