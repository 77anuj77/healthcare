import { PhoneCall, Siren } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EmergencyPage() {
  return (
    <Card className="mx-auto w-full max-w-2xl border-danger bg-red-50">
      <div className="flex items-center gap-3">
        <Siren className="h-7 w-7 text-danger" />
        <h1 className="text-3xl font-bold text-danger">Emergency Help</h1>
      </div>
      <p className="mt-2 text-base">If severe pain, bleeding, or breathing trouble: act now.</p>

      <a href="tel:112" className="mt-6 block">
        <Button variant="danger" fullWidth className="text-lg">
          <PhoneCall className="mr-2 inline h-5 w-5" />
          SOS Call
        </Button>
      </a>

      <ul className="mt-6 space-y-2 text-sm">
        <li>1. Move patient to a safe place.</li>
        <li>2. Keep airway clear and stay calm.</li>
        <li>3. Share exact location landmarks.</li>
      </ul>
    </Card>
  );
}
