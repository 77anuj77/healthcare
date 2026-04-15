"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const bodyAreas = ["Head", "Chest", "Stomach", "Skin", "General"];
const symptomOptions = ["Pain", "Fever", "Cough", "Dizziness", "Rash", "Fatigue"];

export default function SymptomCheckerPage() {
  const [step, setStep] = useState(1);
  const [area, setArea] = useState("");
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [severity, setSeverity] = useState<"low" | "medium" | "high">("low");

  const guidance = useMemo(() => {
    if (severity === "high") return "Seek urgent doctor consultation now.";
    if (severity === "medium") return "Book consultation within 24 hours.";
    return "Monitor symptoms and stay hydrated.";
  }, [severity]);

  function toggleSymptom(value: string) {
    setSymptoms((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  }

  return (
    <Card className="mx-auto w-full max-w-2xl">
      <h1 className="text-2xl font-bold">Symptom Checker</h1>
      <p className="mt-2 text-sm text-muted">Step {step} of 3</p>

      {step === 1 ? (
        <div className="mt-5">
          <h2 className="mb-3 text-lg font-semibold">Where do you feel unwell?</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {bodyAreas.map((item) => (
              <Button
                key={item}
                variant={area === item ? "primary" : "secondary"}
                onClick={() => setArea(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-5">
          <h2 className="mb-3 text-lg font-semibold">Select symptoms</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {symptomOptions.map((item) => (
              <Button
                key={item}
                variant={symptoms.includes(item) ? "primary" : "secondary"}
                onClick={() => toggleSymptom(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-5 space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Severity</h2>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(["low", "medium", "high"] as const).map((level) => (
                <Button
                  key={level}
                  variant={severity === level ? "primary" : "secondary"}
                  onClick={() => setSeverity(level)}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-sky-50 p-4">
            <p className="text-sm font-semibold">Suggested next action</p>
            <p className="text-base">{guidance}</p>
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex gap-3">
        <Button variant="secondary" onClick={() => setStep((s) => Math.max(1, s - 1))}>
          Back
        </Button>
        <Button
          onClick={() => setStep((s) => Math.min(3, s + 1))}
          disabled={(step === 1 && !area) || (step === 2 && symptoms.length === 0)}
        >
          Next
        </Button>
      </div>
    </Card>
  );
}
