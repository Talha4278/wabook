//#region node_modules/.nitro/vite/services/ssr/assets/config-COO7Pf6s.js
/** Server-only WhatsApp Cloud API. Token never goes to the browser. */
var CLINIC_PHONE_ID = "1324830960717933";
function getWhatsappConfig(override) {
	const token = (process.env.WHATSAPP_TOKEN || override?.token || "").trim();
	const phoneId = (process.env.WHATSAPP_PHONE_NUMBER_ID || CLINIC_PHONE_ID || override?.phoneId || "").trim();
	return {
		token,
		phoneId,
		verifyToken: process.env.WHATSAPP_VERIFY_TOKEN?.trim() || "wabook-verify",
		appSecret: process.env.WHATSAPP_APP_SECRET?.trim() || "",
		templateName: (process.env.WHATSAPP_TEMPLATE_NAME || "booking_notification").trim(),
		configured: Boolean(token && phoneId)
	};
}
//#endregion
export { getWhatsappConfig };
