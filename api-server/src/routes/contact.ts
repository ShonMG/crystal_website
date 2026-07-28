import { Router, type IRouter } from "express";
import { createOrUpdateContact, createContactNote } from "../lib/hubspot";

const router: IRouter = Router();

function validateContact(body: unknown): {
  ok: true; fullName: string; email: string; phone: string; message: string;
} | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request body" };
  const b = body as Record<string, unknown>;
  if (typeof b.fullName !== "string" || b.fullName.trim().length < 2)
    return { ok: false, error: "Full name must be at least 2 characters" };
  if (typeof b.email !== "string" || !b.email.includes("@"))
    return { ok: false, error: "A valid email address is required" };
  if (typeof b.phone !== "string" || b.phone.trim().length < 5)
    return { ok: false, error: "A phone number is required" };
  if (typeof b.message !== "string" || b.message.trim().length < 10)
    return { ok: false, error: "Message must be at least 10 characters" };
  return {
    ok: true,
    fullName: b.fullName.trim(),
    email: b.email.trim(),
    phone: b.phone.trim(),
    message: b.message.trim(),
  };
}

router.post("/contact", async (req, res): Promise<void> => {
  const result = validateContact(req.body);
  if (!result.ok) {
    res.status(400).json({ error: result.error });
    return;
  }

  const { fullName, email, phone, message } = result;

  // Split full name into first / last for HubSpot properties.
  const nameParts = fullName.trim().split(/\s+/);
  const firstName = nameParts[0] ?? fullName;
  const lastName = nameParts.slice(1).join(" ") || "-";

  try {
    // 1. Create or update the contact in HubSpot CRM.
    const contactResult = await createOrUpdateContact({
      email,
      firstName,
      lastName,
      phone,
      leadSource: "Website — Discovery Call Form",
    });

    req.log.info(
      {
        email,
        contactId: contactResult.contactId,
        simulated: contactResult.simulated,
        wasUpdated: contactResult.wasUpdated,
      },
      "HubSpot contact created/updated",
    );

    // 2. Attach a note to the contact with the enquiry message.
    const noteBody = [
      `New discovery call enquiry from ${fullName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      ``,
      `Message:`,
      message,
      ``,
      `Source: Crystal Management Services website`,
    ].join("\n");

    const noteResult = await createContactNote(contactResult.contactId, noteBody);

    req.log.info(
      { noteId: noteResult.noteId, simulated: noteResult.simulated },
      "HubSpot note created",
    );

    const isSimulated = contactResult.simulated || noteResult.simulated;

    res.json({
      success: true,
      message: isSimulated
        ? "Enquiry received. (CRM simulation — set HUBSPOT_ACCESS_TOKEN to enable live sync.)"
        : "Enquiry received and logged in CRM. We will be in touch shortly.",
      crmContactId: contactResult.contactId,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to process contact submission");
    res.status(500).json({
      error: "We could not process your enquiry right now. Please call or email us directly.",
    });
  }
});

export default router;
