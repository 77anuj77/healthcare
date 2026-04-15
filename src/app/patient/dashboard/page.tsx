"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { getSupabaseBrowserClient } from "@/lib/supabase";

type Appointment = {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
};

export default function PatientDashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    async function loadData() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setStatus("Configure Supabase keys to load dashboard data.");
        return;
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setStatus("Login as patient to see your dashboard.");
        return;
      }

      const { data, error } = await supabase
        .from("appointments")
        .select("id, appointment_date, appointment_time, status")
        .eq("patient_id", user.id)
        .order("appointment_date", { ascending: true });

      if (error) {
        setStatus(error.message);
        return;
      }

      setAppointments((data ?? []) as Appointment[]);
      setStatus((data?.length ?? 0) > 0 ? "" : "No appointments yet.");
    }

    loadData();
  }, []);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Patient Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold">Health History</h2>
          <p className="mt-2 text-sm text-muted">Track previous consultations and notes.</p>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold">Reminders</h2>
          <p className="mt-2 text-sm text-muted">Medication and follow-up alerts appear here.</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold">Upcoming Appointments</h2>
        {appointments.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {appointments.map((item) => (
              <li key={item.id} className="rounded-lg bg-sky-50 px-3 py-2 text-sm">
                {item.appointment_date} at {item.appointment_time} - {item.status}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">{status}</p>
        )}
      </Card>
    </div>
  );
}
