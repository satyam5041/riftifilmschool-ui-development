import React from "react";
import CareerAccordion from "./CareerAccordion";

const data = [
  { label: "Course Name", value: "Cinematography Course" },
  { label: "Course Type", value: "Diploma" },
  { label: "Course Duration", value: "3 Months, 6 Months, 1 Year" },
  { label: "Batches", value: "Weekdays, Weekends" },
  { label: "Shifts", value: "Morning, Afternoon, Evening" },
  { label: "Mode of Instruction", value: "Classroom" },
  { label: "Eligibility", value: "Intermediate" },
  {
    label: "Placement Opportunities",
    value: (
      <>
        Director of Photography<br />
        Associate Cinematographer<br />
        Assistant Cinematographer<br />
        Focus Puller<br />
        Camera Operator<br />
        Camera Assistant<br />
        Wedding Cinematographer<br />
        Web Series Cinematographer<br />
        Documentary Filmmaker<br />
        Gaffer
      </>
    )
  },
  { label: "Certificate", value: "Diploma in Cinematography" }
];

export default function CareerSection() {
  return (
    <div style={{ padding: "40px" }}>
      <CareerAccordion title="Career Opportunities" data={data} />
    </div>
  );
}
