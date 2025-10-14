import { useState } from 'react';
import { useRouter } from 'next/router';
import api from '@/utils/api';

export default function LeadForm() {
  const [leadType, setLeadType] = useState('Individual');
  const [formData, setFormData] = useState({});
  const router = useRouter();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/leads/add', { ...formData, leadType });
      router.push('/leads/list');
    } catch (error) {
      console.error('Error creating lead:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">Lead Type</label>
        <select
          name="leadType"
          className="shadow border rounded w-full py-2 px-3 text-gray-700"
          onChange={(e) => setLeadType(e.target.value)}
        >
          <option value="Individual">Individual</option>
          <option value="Company">Company</option>
        </select>
      </div>

      {leadType === 'Individual' ? (
        <>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">First Name</label>
            <input type="text" name="firstName" className="shadow border rounded w-full py-2 px-3 text-gray-700" onChange={handleInputChange} />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Last Name</label>
            <input type="text" name="lastName" className="shadow border rounded w-full py-2 px-3 text-gray-700" onChange={handleInputChange} />
          </div>
        </>
      ) : (
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Company Name</label>
          <input type="text" name="companyName" className="shadow border rounded w-full py-2 px-3 text-gray-700" onChange={handleInputChange} />
        </div>
      )}

      {/* Common fields */}
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
        <input type="email" name="email" className="shadow border rounded w-full py-2 px-3 text-gray-700" onChange={handleInputChange} />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">Phone</label>
        <input type="text" name="phone" className="shadow border rounded w-full py-2 px-3 text-gray-700" onChange={handleInputChange} />
      </div>
      <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">WhatsApp Number</label>
          <input type="text" name="whatsappNumber" className="shadow border rounded w-full py-2 px-3 text-gray-700" onChange={handleInputChange} />
      </div>
      <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">LinkedIn Profile</label>
          <input type="text" name="linkedinProfile" className="shadow border rounded w-full py-2 px-3 text-gray-700" onChange={handleInputChange} />
      </div>
      <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Company URL</label>
          <input type="text" name="companyUrl" className="shadow border rounded w-full py-2 px-3 text-gray-700" onChange={handleInputChange} />
      </div>
      <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Notes</label>
          <textarea name="notes" className="shadow border rounded w-full py-2 px-3 text-gray-700" onChange={handleInputChange}></textarea>
      </div>


      <div className="flex items-center justify-between">
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Add Lead
        </button>
      </div>
    </form>
  );
}
