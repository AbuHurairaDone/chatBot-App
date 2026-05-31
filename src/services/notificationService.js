import notifee, { AndroidImportance } from '@notifee/react-native';

export async function showRegisterNotification(name){
    const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH, 
    });



    await notifee.displayNotification({
        title: 'Welcome to AI Chat Bot!',
        body: `Hi ${name}, your registration was successful!`,
        android: {
            channelId,
            smallIcon: 'ic_launcher', 
            sound: 'default',
        },

    });
}