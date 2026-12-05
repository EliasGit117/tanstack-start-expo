import { createFileRoute } from '@tanstack/react-router';
import { HomeScreen } from '@repo/app/features/home/screen';

export const Route = createFileRoute('/')({
  component: HomeScreen
});
