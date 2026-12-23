/** Server-only WhatsApp Cloud API. Token never goes to the browser. */

const CLINIC_PHONE_ID = "1324830960717933";

export function getWhatsappConfig(override?: { token?: string; phoneId?: string }) {
  const token = (process.env.WHATSAPP_TOKEN || override?.token || "").trim();
  const phoneId = (
    process.env.WHATSAPP_PHONE_NUMBER_ID ||
    CLINIC_PHONE_ID ||
    override?.phoneId ||
    ""
  ).trim();
  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN?.trim() || "wabook-verify";
  const appSecret = process.env.WHATSAPP_APP_SECRET?.trim() || "";
  const templateName = (process.env.WHATSAPP_TEMPLATE_NAME || "booking_notification").trim();
  const configured = Boolean(token && phoneId);
  return { token, phoneId, verifyToken, appSecret, templateName, configured };
}
