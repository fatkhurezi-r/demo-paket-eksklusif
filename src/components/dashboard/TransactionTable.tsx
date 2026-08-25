export const TransactionTable = () => {
  const transactions = [
    { id: "TRX-001", client: "Bpk. Budi Santoso", villa: "Oceanic Bliss Estate", date: "Oct 24, 2026", amount: "Rp 75.000.000", status: "Completed" },
    { id: "TRX-002", client: "Ibu Amanda", villa: "The Royal Serenity", date: "Oct 22, 2026", amount: "Rp 45.000.000", status: "Processing" },
    { id: "TRX-003", client: "Mr. John Doe", villa: "Villa Azure Cliff", date: "Oct 20, 2026", amount: "Rp 54.000.000", status: "Completed" },
    { id: "TRX-004", client: "Bpk. Hendra", villa: "Pinecrest Mansion", date: "Oct 18, 2026", amount: "Rp 17.000.000", status: "Completed" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mt-8">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-800">Recent Bookings</h3>
        <button className="text-sm text-gold font-medium hover:underline">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-medium">Transaction ID</th>
              <th className="px-6 py-4 font-medium">Client</th>
              <th className="px-6 py-4 font-medium">Property</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Amount</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.map((trx) => (
              <tr key={trx.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{trx.id}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{trx.client}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{trx.villa}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{trx.date}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{trx.amount}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    trx.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {trx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
