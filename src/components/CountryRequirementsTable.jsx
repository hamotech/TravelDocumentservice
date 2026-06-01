import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Filter } from 'lucide-react';

const tableData = [
  { country: 'United States', status: 'Visa Required', time: '15-30 Days', validity: '10 Years', stay: '6 Months', fee: '$160', docs: 'High' },
  { country: 'United Kingdom', status: 'Visa Required', time: '15-21 Days', validity: '6 Months', stay: '180 Days', fee: '£100', docs: 'High' },
  { country: 'Schengen Area', status: 'Visa Required', time: '10-15 Days', validity: 'Varies', stay: '90 Days', fee: '€80', docs: 'High' },
  { country: 'Japan', status: 'Visa Free (SG)', time: 'N/A', validity: 'N/A', stay: '90 Days', fee: 'Free', docs: 'Low' },
  { country: 'Australia', status: 'ETA Required', time: '24 Hours', validity: '1 Year', stay: '3 Months', fee: 'AUD 20', docs: 'Low' },
  { country: 'China', status: 'Visa Free (SG)', time: 'N/A', validity: 'N/A', stay: '15 Days', fee: 'Free', docs: 'Low' },
  { country: 'Canada', status: 'eTA Required', time: '3 Days', validity: '5 Years', stay: '6 Months', fee: 'CAD 7', docs: 'Medium' },
  { country: 'UAE (Dubai)', status: 'Visa Free (SG)', time: 'N/A', validity: 'N/A', stay: '30 Days', fee: 'Free', docs: 'Low' },
  { country: 'India', status: 'e-Visa Required', time: '3-5 Days', validity: '1 Year', stay: '90 Days', fee: '$25-$80', docs: 'Medium' },
];

const CountryRequirementsTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredData = tableData.filter(item => {
    const matchesSearch = item.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || item.status.includes(filterStatus);
    return matchesSearch && matchesStatus;
  });

  return (
    <section className="py-24 bg-[#FAFAFA] relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.h4
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
            >
              At A Glance
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-base md:text-2xl font-bold mb-6 text-[#0A1A3A] tracking-tight"
            >
              Country <span className="text-[#D4AF37] font-['Playfair_Display'] italic">Requirements</span> Directory
            </motion.h2>
          </div>

          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl overflow-hidden">
            {/* Toolbar */}
            <div className="p-6 md:p-8 border-b border-gray-100 bg-white flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search destination country..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all font-medium text-[#0A1A3A]"
                />
              </div>
              <div className="flex items-center space-x-4 w-full md:w-auto">
                <div className="flex items-center space-x-2 text-sm font-bold text-gray-500 uppercase tracking-widest shrink-0">
                  <Filter size={16} />
                  <span>Filter:</span>
                </div>
                <select 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full md:w-auto bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#0A1A3A] font-bold appearance-none focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all cursor-pointer"
                >
                  <option value="All">All Types</option>
                  <option value="Visa Required">Visa Required</option>
                  <option value="Visa Free">Visa Free</option>
                  <option value="eTA">eTA / e-Visa</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Country</th>
                    <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Visa Required</th>
                    <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Processing Time</th>
                    <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Stay Duration</th>
                    <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Entry Type</th>
                    <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Embassy Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredData.length > 0 ? filteredData.map((row, index) => (
                    <motion.tr 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      key={index} 
                      className="hover:bg-gray-50 transition-colors duration-200 group cursor-pointer"
                    >
                      <td className="p-6 font-bold text-[#0A1A3A] group-hover:text-[#D4AF37] transition-colors">{row.country}</td>
                      <td className="p-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          row.status.includes('Free') ? 'bg-green-100 text-green-700' : 
                          row.status.includes('Required') && !row.status.includes('eTA') ? 'bg-red-100 text-red-700' : 
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="p-6 text-sm font-semibold text-gray-600">{row.time}</td>
                      <td className="p-6 text-sm font-semibold text-gray-600">{row.stay}</td>
                      <td className="p-6 text-sm font-semibold text-gray-600">{row.validity}</td>
                      <td className="p-6 text-sm font-semibold text-gray-600">{row.fee}</td>
                    </motion.tr>
                  )) : (
                    <tr>
                      <td colSpan="7" className="p-10 text-center text-gray-400 font-medium">
                        No destinations found matching your criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-400 font-medium">* Requirements shown are based on Singapore (SG) passport holders. Requirements may vary for other nationalities.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountryRequirementsTable;
