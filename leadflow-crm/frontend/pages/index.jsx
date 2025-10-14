import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <Head>
        <title>LeadFlow CRM</title>
        <meta name="description" content="Manage your business leads in one place." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold text-gray-800">
          Welcome to <span className="text-blue-600">LeadFlow CRM</span>
        </h1>

        <p className="mt-3 text-2xl text-gray-600">
          Your central hub for managing business leads efficiently.
        </p>

        <div className="flex flex-wrap items-center justify-around max-w-4xl mt-6 sm:w-full">
          <Link href="/leads/list" className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600">
            <h3 className="text-2xl font-bold">Get Started &rarr;</h3>
            <p className="mt-4 text-xl">
              Log in to view and manage your leads.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
