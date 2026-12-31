import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ManualLab } from '@/components/manual-lab';

export default function LabPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 md:py-16">
      <Link href="/" className="mb-5 inline-flex items-center gap-2 py-2 text-sm">
        <ArrowLeft size={16} aria-hidden /> Voltar ao monitor
      </Link>
      <ManualLab />
    </main>
  );
}
