import Link from 'next/link';

export const metadata = {
  title: 'Test Screen',
  eventLabel: '[GTM]: Test',
};

export default function Test() {
  return (
    <div>
      <h1>Test</h1>
      <Link href="/">Home</Link>
      <Link href="/test/hello-world">Test Id</Link>
      <Link href="/test/example">Example</Link>
    </div>
  );
}
