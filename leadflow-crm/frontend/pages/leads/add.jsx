import Head from 'next/head';
import LeadForm from '../../components/LeadForm';

export default function AddLeadPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>Add New Lead - LeadFlow CRM</title>
      </Head>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">Add New Lead</h1>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <LeadForm />
      </div>
    </div>
  );
}
