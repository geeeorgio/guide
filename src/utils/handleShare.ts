import { Share } from 'react-native';

export const handleShare = async (
  message = 'Look what i got!',
  url = 'https://example.com',
  title = 'Share link',
): Promise<void> => {
  try {
    const result = await Share.share({
      message,
      url,
      title,
    });

    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        console.log('Shared with', result.activityType);
      } else {
        console.log('Shared!');
      }
    } else if (result.action === Share.dismissedAction) {
      console.log('Closed share window');
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error(error);
    }
  }
};
