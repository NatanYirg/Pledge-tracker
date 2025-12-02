"use client";

import React, { useEffect, useState } from "react";
import { getAllFollowUps, getAllPledges } from "@/utils/api";

interface FollowUp {
  _id: string;
  first_name: string;
  middle_name: string;
  email: string;
  role: string;
  status: string;
  assigned_pledges: any[];
  created_date: string;
}

interface Pledge {
  _id: string;
  full_name: string;
  phone_number: string;
  email?: string;
  promised_amount: number;
  status: string;
  assigned_followup?: FollowUp;
  created_at: string;
}

const DashboardPage = () => {
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const [pledges, setPledges] = useState<Pledge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const followUpsRes = await getAllFollowUps();
        const pledgesRes = await getAllPledges();

        setFollowUps(followUpsRes.data.data || []);
        setPledges(pledgesRes.data.pledges || []);
      } catch (error: any) {
        console.error("AXIOS ERROR:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {loading ? (
        <div className="text-gray-600">Loading data...</div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-4 rounded shadow">
              <h2 className="text-lg font-semibold">Follow-Ups</h2>
              <p className="text-2xl mt-2">{followUps.length}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h2 className="text-lg font-semibold">Pledges</h2>
              <p className="text-2xl mt-2">{pledges.length}</p>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <h2 className="text-lg font-semibold">Paid Pledges</h2>
              <p className="text-2xl mt-2">
                {pledges.filter((p) => p.status === "paid").length}
              </p>
            </div>
          </div>

          {/* Follow-Up Table */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-2">Follow-Up Users</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded shadow">
                <thead>
                  <tr>
                    <th className="py-2 px-4 border-b">Name</th>
                    <th className="py-2 px-4 border-b">Email</th>
                    <th className="py-2 px-4 border-b">Status</th>
                    <th className="py-2 px-4 border-b">Assigned Pledges</th>
                  </tr>
                </thead>
                <tbody>
                  {followUps.map((f) => (
                    <tr key={f._id} className="text-center">
                      <td className="py-2 px-4 border-b">
                        {f.first_name} {f.middle_name}
                      </td>
                      <td className="py-2 px-4 border-b">{f.email}</td>
                      <td className="py-2 px-4 border-b">{f.status}</td>
                      <td className="py-2 px-4 border-b">{f.assigned_pledges.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pledges Table */}
          <div>
            <h2 className="text-xl font-bold mb-2">Pledges</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded shadow">
                <thead>
                  <tr>
                    <th className="py-2 px-4 border-b">Name</th>
                    <th className="py-2 px-4 border-b">Phone</th>
                    <th className="py-2 px-4 border-b">Email</th>
                    <th className="py-2 px-4 border-b">Amount</th>
                    <th className="py-2 px-4 border-b">Status</th>
                    <th className="py-2 px-4 border-b">Assigned Follow-Up</th>
                  </tr>
                </thead>
                <tbody>
                  {pledges.map((p) => (
                    <tr key={p._id} className="text-center">
                      <td className="py-2 px-4 border-b">{p.full_name}</td>
                      <td className="py-2 px-4 border-b">{p.phone_number}</td>
                      <td className="py-2 px-4 border-b">{p.email || "-"}</td>
                      <td className="py-2 px-4 border-b">{p.promised_amount}</td>
                      <td className="py-2 px-4 border-b">{p.status}</td>
                      <td className="py-2 px-4 border-b">
                        {p.assigned_followup ? `${p.assigned_followup.first_name} ${p.assigned_followup.middle_name}` : "-"}
                      </td>
                    </tr>
                  ))}
                  

                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;
