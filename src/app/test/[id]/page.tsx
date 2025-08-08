import Link from 'next/link';

export const metadata = {
  title: 'Test Screen Id',
  eventLabel: '[GTM]: Test Id',
};

export default function TestId() {
  return (
    <div>
      <h1>Test Id</h1>
      <Link href="/">Home</Link>
    </div>
  );
}
