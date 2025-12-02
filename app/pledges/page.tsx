"use client";

import { useEffect, useState } from "react";
import { getAllPledges } from "@/utils/api";
import React from "react";

export default function PledgesPage() {
  const [pledges, setPledges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPledges() {
      setLoading(true);
      try {
        const res = await getAllPledges();
        setPledges(res.data.pledges || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchPledges();
  }, []);

  if (loading) return <div className="p-8">Loading pledges...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Pledges</h1>
      {pledges.length === 0 ? (
        <p>No pledges found.</p>
      ) : (
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gray-100">
            <tr className="text-center">
              <th className="p-2 border">Full Name</th>
              <th className="p-2 border">Phone</th>
              <th className="p-2 border">Promised Amount</th>
              <th className="p-2 border">Amount Paid</th>
              <th className="p-2 border">Remaining</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Follow-Up</th>
            </tr>
          </thead>
          <tbody>
            {pledges.map(p => (
              <tr key={p._id} className="text-center">
                <td className="p-2 border">{p.full_name}</td>
                <td className="p-2 border">{p.phone_number}</td>
                <td className="p-2 border">{p.promised_amount}</td>
                <td className="p-2 border">{p.amount_paid}</td>
                <td className="p-2 border">{p.remaining_amount}</td>
                <td className="p-2 border">{p.status}</td>
                <td className="p-2 border">{p.assigned_followup?.first_name || "Unassigned"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
