import { ScrollView, View } from 'react-native'
import { TextLink } from '@repo/navigation'
import { m } from '../../paraglide/messages'
import { USERS } from '../../lib/users'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card'
import { Text } from '../../components/ui/text'

export function UserListScreen() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 32, gap: 24, alignItems: 'stretch' }}
    >
      <Text variant="h3">{m["features.users.title"]()}</Text>

      <View className="flex-col gap-3">
        {USERS.map((user) => (
          <Card key={user.id}>
            <CardHeader>
              <CardTitle>{user.name}</CardTitle>
              <CardDescription>
                {user.role} · {user.email}
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <TextLink href={`/users/${user.id}`}>{m["features.users.details"]()}</TextLink>
            </CardFooter>
          </Card>
        ))}
      </View>

      <TextLink href="/" dismissTo>
        {m["features.users.backHome"]()}
      </TextLink>
    </ScrollView>
  )
}
