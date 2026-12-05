import { createFileRoute } from '@tanstack/react-router'
import { UserListScreen } from '@repo/app/features/user/list-screen';

export const Route = createFileRoute('/users/')({
  component: UserListScreen
})
