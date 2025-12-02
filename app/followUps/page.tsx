"use client";

import { useEffect, useState } from "react";
import { getAllFollowUps } from "@/utils/api";
import React from "react";

export default function FollowUpsPage() {
  const [followUps, setFollowUps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFollowUps() {
      setLoading(true);
      try {
        const res = await getAllFollowUps();
        setFollowUps(res.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchFollowUps();
  }, []);

  if (loading) return <div className="p-8">Loading follow-ups...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Follow-Up Users</h1>
      {followUps.length === 0 ? (
        <p>No follow-up users found.</p>
      ) : (
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Role</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Assigned Pledges</th>
            </tr>
          </thead>
          <tbody>
            {followUps.map(fu => (
              <tr key={fu._id} className="text-center">
                <td className="p-2 border">{fu.first_name} {fu.middle_name}</td>
                <td className="p-2 border">{fu.email}</td>
                <td className="p-2 border">{fu.role}</td>
                <td className="p-2 border">{fu.status}</td>
                <td className="p-2 border">{fu.assigned_pledges?.length || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
