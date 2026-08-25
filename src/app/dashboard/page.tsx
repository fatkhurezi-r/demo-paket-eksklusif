import { FaWallet, FaBed, FaUsers, FaArrowUp } from "react-icons/fa";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { TransactionTable } from "@/components/dashboard/TransactionTable";
import { Button } from "@/components/ui/Button";

export default function Dashboard() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Dashboard Overview</h1>
          <p className="text-gray-500">Welcome back, RevTech Admin.</p>
        </div>
        <Button variant="primary">
          + Add Property
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-amber-50 p-3 rounded-xl">
              <FaWallet className="text-gold text-xl" />
            </div>
            <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-lg">
              <FaArrowUp className="mr-1" /> 12.5%
            </span>
          </div>
          <p className="text-sm font-medium text-gray-500 mb-1">Total Revenue</p>
          <h4 className="text-2xl font-bold text-gray-900">Rp 1.54B</h4>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-blue-50 p-3 rounded-xl">
              <FaBed className="text-blue-500 text-xl" />
            </div>
            <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-lg">
              <FaArrowUp className="mr-1" /> 4.2%
            </span>
          </div>
          <p className="text-sm font-medium text-gray-500 mb-1">Active Bookings</p>
          <h4 className="text-2xl font-bold text-gray-900">142</h4>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-purple-50 p-3 rounded-xl">
              <FaUsers className="text-purple-500 text-xl" />
            </div>
            <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-lg">
              <FaArrowUp className="mr-1" /> 8.1%
            </span>
          </div>
          <p className="text-sm font-medium text-gray-500 mb-1">Total Clients</p>
          <h4 className="text-2xl font-bold text-gray-900">856</h4>
        </div>
      </div>

      <RevenueChart />
      <TransactionTable />
    </div>
  );
}
