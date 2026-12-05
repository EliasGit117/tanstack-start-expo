import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../../components/ui/text';
import { Image } from 'expo-image';
import { m } from '../../paraglide/messages';


export function BlogScreen() {

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.container}>
      {Platform.OS === 'web' && <Text variant="h3">{m['features.blog.title']()}</Text>}
      <Text variant="muted">
        {m['features.blog.subtitle']()}
      </Text>

      <View style={{ width: '100%', height: 200 }}>
        <Image
          className="h-full w-full rounded-md"
          placeholder={{ thumbhash: "EwgGBYAHo2mvZ4h3lLpZediPlPxY" }}
          source={{
            uri: "https://images.unsplash.com/photo-1672758247442-82df22f5899e",
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Platform.OS === 'ios' ? 24 : 16,
    gap: 16,
    alignItems: 'flex-start'
  }
});
