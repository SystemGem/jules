export default function LeadCard({ lead }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-2">
        {lead.leadType === 'Individual' ? `${lead.firstName} ${lead.lastName}` : lead.companyName}
      </h2>
      <p className="text-gray-600 mb-2">{lead.email}</p>
      <p className="text-gray-600 mb-4">{lead.phone}</p>
      <div className="flex justify-between items-center">
        <span className={`px-2 py-1 text-sm rounded-full ${
          lead.status === 'New' ? 'bg-blue-200 text-blue-800' :
          lead.status === 'Contacted' ? 'bg-yellow-200 text-yellow-800' :
          lead.status === 'Interested' ? 'bg-green-200 text-green-800' :
          lead.status === 'Converted' ? 'bg-purple-200 text-purple-800' :
          'bg-red-200 text-red-800'
        }`}>
          {lead.status}
        </span>
      </div>
    </div>
  );
}
