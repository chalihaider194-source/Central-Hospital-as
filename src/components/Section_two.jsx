import React from "react";
import "../css/Section_two.css";
import Cards from "./Cards";
import {
  Pill,
  HeartPulse,
  Scissors,
  Brain,
  Bone,
  Droplets,
  Baby,
  HeartHandshake,
  Sparkles,
  Scan,
  Droplet,
  FlaskConical,
  Monitor,
  Activity,
  Stethoscope,
  Microscope,
  Ambulance,
  Hospital,
  ClipboardPlus,
  ShieldPlus,
  Syringe,
  Building2,
  UtensilsCrossed,
  BedDouble,
  ParkingCircle,
  Cross,
} from "lucide-react";


const Section_two = () => {
  const services = [
  { icon: <Pill size={40} color="#0085C0" />, heading: "Medicine" },
  { icon: <HeartPulse size={40} color="#0085C0" />, heading: "Cardiology" },
  { icon: <Scissors size={40} color="#0085C0" />, heading: "General Surgery" },
  { icon: <Brain size={40} color="#0085C0" />, heading: "Neurosurgery" },
  { icon: <Bone size={40} color="#0085C0" />, heading: "Orthopaedics" },
  { icon: <Droplets size={40} color="#0085C0" />, heading: "Urology" },
  { icon: <Baby size={40} color="#0085C0" />, heading: "Pediatrics" },
  { icon: <HeartHandshake size={40} color="#0085C0" />, heading: "Gynecology" },
  { icon: <Sparkles size={40} color="#0085C0" />, heading: "Plastic Surgery" },
  { icon: <Scan size={40} color="#0085C0" />, heading: "Ultrasound" },
  { icon: <Droplet size={40} color="#0085C0" />, heading: "Blood Bank" },
  { icon: <FlaskConical size={40} color="#0085C0" />, heading: "Clinical Laboratory" },
  { icon: <Monitor size={40} color="#0085C0" />, heading: "ICU / CCU" },
  { icon: <Activity size={40} color="#0085C0" />, heading: "ECG / ETT" },
  { icon: <Stethoscope size={40} color="#0085C0" />, heading: "Chest Diseases" },
  { icon: <Microscope size={40} color="#0085C0" />, heading: "Pathology" },
  { icon: <Ambulance size={40} color="#0085C0" />, heading: "Emergency" },
  { icon: <Hospital size={40} color="#0085C0" />, heading: "Operation Theatre" },
  { icon: <ClipboardPlus size={40} color="#0085C0" />, heading: "Health Checkup" },
  { icon: <ShieldPlus size={40} color="#0085C0" />, heading: "Vaccination" },
  { icon: <Syringe size={40} color="#0085C0" />, heading: "Dialysis" },
  { icon: <Building2 size={40} color="#0085C0" />, heading: "Mosque" },
  { icon: <UtensilsCrossed size={40} color="#0085C0" />, heading: "Canteen" },
  { icon: <BedDouble size={40} color="#0085C0" />, heading: "Private / VIP Rooms" },
  { icon: <ParkingCircle size={40} color="#0085C0" />, heading: "Parking" },
  { icon: <Cross size={40} color="#0085C0" />, heading: "Pharmacy" },
];
  return (
    <section className="head3">
      <h2>Our Services and Facilities</h2>

      <p>
        We understand that the health needs of every patient are different,
        which is why at Central Hospital Gujranwala we cover almost all
        specialties under one roof.
      </p>
  <Cards data={services.slice(0, 4)} />
<Cards data={services.slice(4, 8)} />
<Cards data={services.slice(8, 12)} />
<Cards data={services.slice(12, 16)} />
<Cards data={services.slice(16, 20)} />
<Cards data={services.slice(20, 24)} />
<Cards data={services.slice(24, 26)} />


    </section>
  );
};

export default Section_two;