import Link from 'next/link';

export const metadata = {
  title: 'Example',
  eventLabel: '[GTM]: Example',
};

export default function Example() {
  return (
    <div>
      <h1>Example</h1>
      <Link href="/">Home</Link>
    </div>
  );
}
