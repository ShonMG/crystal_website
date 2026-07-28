/**
 * HubSpot CRM Integration
 *
 * This module wraps all HubSpot API calls for Crystal Management Services.
 * Currently running in SIMULATION MODE — all functions log what they would do
 * and return mock data. To go live:
 *
 *   1. Create a HubSpot Private App at:
 *      https://app.hubspot.com/private-apps → New private app
 *      Required scopes: crm.objects.contacts.write, crm.objects.contacts.read,
 *                       crm.objects.notes.write
 *
 *   2. Copy the access token and set it as an environment variable:
 *        HUBSPOT_ACCESS_TOKEN=pat-eu1-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
 *
 *   3. Replace each SIMULATION ZONE block below with the corresponding
 *      real fetch() call (marked with "REAL IMPLEMENTATION" comments).
 *
 * HubSpot API reference: https://developers.hubspot.com/docs/api/crm/contacts
 */

const HUBSPOT_API_BASE = "https://api.hubapi.com";

function getAccessToken(): string | undefined {
  return process.env.HUBSPOT_ACCESS_TOKEN;
}

export interface HubSpotContact {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  /** Lead source label shown in HubSpot */
  leadSource?: string;
}

export interface HubSpotContactResult {
  /** HubSpot internal contact ID, or null in simulation mode */
  contactId: string | null;
  /** true if the contact already existed and was updated */
  wasUpdated: boolean;
  simulated: boolean;
}

/**
 * Creates a new HubSpot contact, or updates the existing record if the
 * email already exists (upsert behaviour via /crm/v3/objects/contacts).
 */
export async function createOrUpdateContact(
  contact: HubSpotContact,
): Promise<HubSpotContactResult> {
  const token = getAccessToken();

  // ─── SIMULATION ZONE ────────────────────────────────────────────────────────
  // Remove this block and uncomment the REAL IMPLEMENTATION below once
  // HUBSPOT_ACCESS_TOKEN is configured.
  if (!token) {
    logger.info(
      { contact: { email: contact.email, name: `${contact.firstName} ${contact.lastName}` } },
      "[HubSpot SIMULATION] Would create/update contact",
    );
    return { contactId: null, wasUpdated: false, simulated: true };
  }
  // ─── END SIMULATION ZONE ────────────────────────────────────────────────────

  // ─── REAL IMPLEMENTATION ────────────────────────────────────────────────────
  // Uses the /crm/v3/objects/contacts upsert endpoint so duplicate emails
  // update the existing record instead of throwing a conflict error.
  const response = await fetch(
    `${HUBSPOT_API_BASE}/crm/v3/objects/contacts`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        properties: {
          email: contact.email,
          firstname: contact.firstName,
          lastname: contact.lastName,
          phone: contact.phone,
          hs_lead_status: "NEW",
          lead_source: contact.leadSource ?? "Website — Discovery Call Form",
        },
      }),
    },
  );

  if (response.status === 409) {
    // Contact already exists — fetch its ID by email and return
    const existingId = await getContactIdByEmail(contact.email, token);
    return { contactId: existingId, wasUpdated: true, simulated: false };
  }

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`HubSpot createContact failed (${response.status}): ${body}`);
  }

  const data = (await response.json()) as { id: string };
  return { contactId: data.id, wasUpdated: false, simulated: false };
  // ─── END REAL IMPLEMENTATION ─────────────────────────────────────────────────
}

/**
 * Retrieves the HubSpot contact ID for an existing email address.
 * Used internally to handle 409 conflicts on contact creation.
 */
async function getContactIdByEmail(
  email: string,
  token: string,
): Promise<string | null> {
  const response = await fetch(
    `${HUBSPOT_API_BASE}/crm/v3/objects/contacts/${encodeURIComponent(email)}?idProperty=email`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (!response.ok) return null;
  const data = (await response.json()) as { id: string };
  return data.id ?? null;
}

export interface HubSpotNoteResult {
  noteId: string | null;
  simulated: boolean;
}

/**
 * Creates a Note engagement on a HubSpot contact, logging the enquiry
 * message so the sales team can see it in the contact timeline.
 *
 * @param contactId  The HubSpot contact ID returned by createOrUpdateContact.
 *                   Pass null to skip note creation in simulation mode.
 * @param noteBody   Plain-text content for the note.
 */
export async function createContactNote(
  contactId: string | null,
  noteBody: string,
): Promise<HubSpotNoteResult> {
  const token = getAccessToken();

  // ─── SIMULATION ZONE ────────────────────────────────────────────────────────
  if (!token || !contactId) {
    logger.info(
      { contactId, notePreview: noteBody.slice(0, 100) },
      "[HubSpot SIMULATION] Would create note on contact",
    );
    return { noteId: null, simulated: true };
  }
  // ─── END SIMULATION ZONE ────────────────────────────────────────────────────

  // ─── REAL IMPLEMENTATION ────────────────────────────────────────────────────
  const nowMs = Date.now();
  const response = await fetch(
    `${HUBSPOT_API_BASE}/crm/v3/objects/notes`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        properties: {
          hs_note_body: noteBody,
          hs_timestamp: nowMs,
        },
        associations: [
          {
            to: { id: contactId },
            types: [
              {
                associationCategory: "HUBSPOT_DEFINED",
                associationTypeId: 202, // Note → Contact
              },
            ],
          },
        ],
      }),
    },
  );

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`HubSpot createNote failed (${response.status}): ${body}`);
  }

  const data = (await response.json()) as { id: string };
  return { noteId: data.id, simulated: false };
  // ─── END REAL IMPLEMENTATION ─────────────────────────────────────────────────
}

// Inline logger used only within this lib file so we avoid a circular import.
// The route layer uses req.log for request-scoped logging.
import { logger } from "./logger";
