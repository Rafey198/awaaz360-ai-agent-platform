import type { IssueCategory } from "@/lib/schemas/agentSchemas";

export interface TestScenario {
  id: string;
  label: string;
  category: IssueCategory;
  complaint: string;
  location: string;
  sampleFiles?: { filename: string; extractedText: string }[];
}

export const TEST_SCENARIOS: TestScenario[] = [
  {
    id: "health",
    label: "Health: Hospital Medicine Refusal",
    category: "health",
    location: "Rawalpindi",
    complaint:
      "Meri mother ko DHQ Hospital Rawalpindi se medicine nahi di gayi, doctor ne prescription likhi thi but pharmacy walay ne kaha bahar se lo. Hum ne private pharmacy se 1850 rupees ki medicine khareedi. Patient ID HSP-55991 aur token OPD-88421 hai.",
    sampleFiles: [
      {
        filename: "test_hospital_prescription.png",
        extractedText:
          "DHQ Hospital Rawalpindi Prescription Patient ID: HSP-55991 Medicines: Amoxicillin, Paracetamol",
      },
      {
        filename: "test_hospital_token_slip.png",
        extractedText: "OPD Token Slip DHQ Hospital Token: OPD-88421 Date: 2026-05-01",
      },
      {
        filename: "test_private_pharmacy_receipt.png",
        extractedText: "Private Pharmacy Receipt Amount PKR 1850 Paid medicines",
      },
    ],
  },
  {
    id: "water",
    label: "Water: Contaminated Supply",
    category: "water",
    location: "Orangi Town, Karachi",
    complaint:
      "Hamare area mein pani zyada dirty aa raha hai, bachay stomach infection se bemar ho gaye. Complaint pehle bhi ki thi lekin koi action nahi. Area Orangi Town Block 7.",
  },
  {
    id: "nadra",
    label: "NADRA: CNIC Delay",
    category: "nadra",
    location: "Lahore",
    complaint:
      "Mera CNIC 45 din se pending hai. NADRA token NAD-224488 tha. Application date 15 March 2026. Office walay kehte hain wait karo.",
    sampleFiles: [
      {
        filename: "test_nadra_token.png",
        extractedText: "NADRA Application Token NAD-224488 Status: Pending",
      },
    ],
  },
  {
    id: "education",
    label: "Education: Scholarship Appeal",
    category: "education",
    location: "Multan",
    complaint:
      "Meri scholarship application reject ho gayi bina clear reason ke. Roll number 2024-HEC-9912. Main merit pe eligible hun aur appeal karna chahta hun.",
  },
  {
    id: "telecom",
    label: "Telecom: Overbilling",
    category: "telecom",
    location: "Islamabad",
    complaint:
      "Jazz ne bill mein extra package charges lagaye hain jo maine subscribe nahi kiya. Bill amount 4200 hai jabke package 2500 ka hai. Complaint number CMP-778899 pe register ki thi lekin koi jawab nahi.",
    sampleFiles: [
      {
        filename: "test_telecom_bill.png",
        extractedText: "Jazz Bill Amount PKR 4200 Package charges 1700 Complaint CMP-778899",
      },
    ],
  },
  {
    id: "electricity",
    label: "Electricity: Paid Bill Disconnected",
    category: "electricity",
    location: "Gulshan-e-Iqbal",
    complaint:
      "Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.",
    sampleFiles: [
      {
        filename: "test_electricity_bill.png",
        extractedText:
          "Electricity Bill Consumer Ref: 123456 Amount Rs 4850 Status PAID",
      },
    ],
  },
];

export const ELECTRICITY_DEMO_COMPLAINT = TEST_SCENARIOS.find(
  (s) => s.id === "electricity"
)!.complaint;
