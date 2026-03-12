import { redirect } from 'next/navigation';

// Root route redirects to dashboard home (rendered by (dashboard)/page.tsx)
export default function RootPage() {
  redirect('/');
}
