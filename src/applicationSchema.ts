import { z } from "zod";

export const applicationSchema = z.object({
    company: z
        .string(),
    jobTitle: z
        .string(),
    location: z
        .string(),
    dateApplied: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD"),
    status: z
        .enum(["Applied", "Interview", "Offer", "Rejected"]),
    salaryMin: z
        .string()
        .regex(/^\d*$/, "Numbers only, no $ or commas")
        .optional(),
    salaryMax: z
        .string()
        .regex(/^\d*$/, "Numbers only, no $ or commas")
        .optional(),
    interviewDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD")
        .or(z.literal(""))
        .optional(),
    offerAmount: z
        .string()
        .regex(/^\d*$/, "Numbers only, no $ or commas")
        .optional(),
    contactEmail: z
        .email("Please enter an email")
        .or(z.literal(""))
        .optional(),
    notes: z
        .string()
        .max(500)
        .optional()
})
    .refine(
        ({ dateApplied }) => {
            const now = new Date();
            const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
            return today >= dateApplied;
        },
        { message: "The date applied cannot be in the future." ,
            path: ["dateApplied"]
        }
    )
    .refine(
        (obj) => obj.salaryMax != null && obj.salaryMin != null && obj.salaryMax >= obj?.salaryMin,
        { message: "Maximum salary should be larger than minimum salary. ",
            path: ["salaryMax", "salaryMin"] }
    )
    .refine(
        ({ status, interviewDate }) => {
            return status === "Interview" ? interviewDate !== "" : true;
        },
        { message: "Enter the interview date",
            path: ["interviewDate"] }
    )
    .refine(
        ({ status, interviewDate }) => {
            if (!interviewDate || interviewDate === "") return true;
            const now = new Date();
            const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
            return today <= interviewDate;
        },
        { message: "When an interview date is entered, it must be on or after the date applied.",
            path: ["interviewDate"] }
    )
    .refine(
        ({ status, offerAmount }) => status === "Offer" ? offerAmount !== "" : true,
        { message: "When the status is Offer, the offer amount is required and must be a whole number.",
            path: ["offerAmount"] }
    )
    .refine(
        ({ status, offerAmount }) => status !== "Offer" ? offerAmount === "" : true,
        { message: "When the status is not Offer, the offer amount must be left empty.",
            path: ["offerAmount"] }
    )
    ;//Schema not erroring

export type ApplicationFormData = z.infer<typeof applicationSchema>;