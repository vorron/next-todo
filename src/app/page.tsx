import { redirect } from 'next/navigation';
import { APP_ROUTES } from '@/shared/lib/config';

export default function HomePage() {
  redirect(APP_ROUTES.TODOS);
}
