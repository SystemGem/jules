import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import api from '@/utils/api';
import LeadCard from '@/components/LeadCard';

export default function LeadsList() {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await api.get('/leads');
        setLeads(res.data);
      } catch (error) {
        console.error('Error fetching leads:', error);
      }
    };
    fetchLeads();
  }, []);

  const filteredLeads = leads
    .filter(lead =>
      (lead.firstName?.toLowerCase() || lead.companyName?.toLowerCase()).includes(searchTerm.toLowerCase())
    )
    .filter(lead => (filterStatus ? lead.status === filterStatus : true));

  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>All Leads - LeadFlow CRM</title>
      </Head>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">All Leads</h1>
        <Link href="/leads/add" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Add New Lead
        </Link>
      </div>

      <div className="flex mb-6 space-x-4">
        <input
          type="text"
          placeholder="Search leads..."
          className="border border-gray-300 rounded-md px-4 py-2 w-full"
          onChange={e => setSearchTerm(e.target.value)}
        />
        <select
          className="border border-gray-300 rounded-md px-4 py-2"
          onChange={e => setFilterStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Interested">Interested</option>
          <option value="Converted">Converted</option>
          <option value="Lost">Lost</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLeads.map(lead => (
          <LeadCard key={lead.id} lead={lead} />
        ))}
      </div>
    </div>
  );
}
