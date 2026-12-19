import Link from 'next/link';
export default function NotFound() {
  return <div className="py-20 text-center"><h1 className="text-3xl font-extrabold">Mavzu topilmadi</h1><Link href="/#mavzular" className="mt-4 inline-block underline">Mavzular ro'yxatiga qaytish</Link></div>;
}
