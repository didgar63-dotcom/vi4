import React, { Suspense } from 'react';
import ProcessingClient from '@/components/processing/ProcessingClient';

export default function Page() {
  return (
    <Suspense fallback={<div>در حال بارگذاری...</div>}>
      <ProcessingClient />
    </Suspense>
  );
}
