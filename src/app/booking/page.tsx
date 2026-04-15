"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getSupabaseBrowserClient } from "@/lib/supabase";

const doctors = [
  { id: "d1", name: "Dr. Anita Rao", specialty: "General Medicine" },
  { id: "d2", name: "Dr. Vivek Singh", specialty: "Pediatrics" },
  { id: "d3", name: "Dr. Meera Das", specialty: "Women Health" },
];

export default function BookingPage() {
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function bookConsultation() {
    setLoading(true);
    setStatus("");

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setStatus("Supabase keys missing. Add env values to store bookings.");
      setLoading(false);
      return;
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setStatus("Please login as a patient before booking.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("appointments").insert({
      patient_id: user.id,
      doctor_id: selectedDoctor,
      appointment_date: date,
      appointment_time: time,
      status: "pending",
    });

    setStatus(error ? error.message : "Booking request submitted.");
    setLoading(false);
  }

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Consultation Booking</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {doctors.map((doctor) => (
          <button
            key={doctor.id}
            className={`rounded-2xl border p-4 text-left ${
              selectedDoctor === doctor.id
                ? "border-primary bg-sky-50"
                : "border-sky-100 bg-white"
            }`}
            onClick={() => setSelectedDoctor(doctor.id)}
          >
            <p className="text-lg font-semibold">{doctor.name}</p>
            <p className="text-sm text-muted">{doctor.specialty}</p>
          </button>
        ))}
      </div>

      <Card className="max-w-xl">
        <div className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Date</span>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-12 w-full rounded-xl border border-sky-200 px-3"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium">Time</span>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="h-12 w-full rounded-xl border border-sky-200 px-3"
            />
          </label>

          <Button onClick={bookConsultation} disabled={loading || !date} fullWidth>
            {loading ? "Saving..." : "Confirm Booking"}
          </Button>
        </div>
        {status ? <p className="mt-3 text-sm text-muted">{status}</p> : null}
      </Card>
    </div>
  );
}
