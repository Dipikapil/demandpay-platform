'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ThankYouPage from '@/components/thank-you';

const Page = () => {
  const [canAccess, setCanAccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const sessionEnded = localStorage.getItem('sessionended');
    const userid = localStorage.getItem('userId');
    if (sessionEnded === 'true' && userid && userid.length > 3) {
      setCanAccess(true);
    } else {
      router.push('/'); // Redirect to home or another page if access not allowed
    }
  }, [router]);

  if (!canAccess) return null; // or a loading spinner if you like

  return (
    <div>
      <ThankYouPage />
    </div>
  );
};

export default Page;
