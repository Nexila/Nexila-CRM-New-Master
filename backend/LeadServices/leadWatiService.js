
const axios = require("axios");

// =====================================================
// WATI CONFIGURATION
// =====================================================

const WATI_BASE_URL = process.env.WATI_BASE_URL;
const WATI_API_KEY = process.env.WATI_API_KEY;

// =====================================================
// CREATE LEAD WATI MESSAGE
// =====================================================

const createLeadWatiMsg = async (lead) => {
  try {

    // =================================================
    // VALIDATE CONFIGURATION
    // =================================================

    if (!WATI_BASE_URL) {
      throw new Error("WATI_BASE_URL is missing");
    }

    if (!WATI_API_KEY) {
      throw new Error("WATI_API_KEY is missing");
    }

    if (!lead) {
      throw new Error("Lead details are required");
    }

    // =================================================
    // VALIDATE PHONE
    // =================================================

    if (!lead.phone) {
      throw new Error("Lead phone number is required");
    }

    const phoneNumber = String(lead.phone)
      .replace(/\D/g, "")
      .trim();

    if (phoneNumber.length !== 10) {
      throw new Error("Lead phone number must contain 10 digits");
    }

    // =================================================
    // INDIA COUNTRY CODE
    // =================================================

    const whatsappNumber = `91${phoneNumber}`;

    // =================================================
    // TEMPLATE VALUES
    // =================================================

    const name = String(lead.name || "Customer");
    const domain = String(lead.domain || "your selected domain");
    const program = String(lead.lookingfor || "Program");

    // =================================================
    // WATI TEMPLATE PARAMETERS
    // =================================================

    // {{1}} - Name
    // {{2}} - Domain
    // {{3}} - Program

    const parameters = [
      {
        name: "1",
        value: name,
      },
      {
        name: "2",
        value: domain,
      },
      {
        name: "3",
        value: program,
      },
    ];

    // =================================================
    // WATI API URL
    // =================================================

    const url =
      `${WATI_BASE_URL}/api/v1/sendTemplateMessage` +
      `?whatsappNumber=${whatsappNumber}`;

    // =================================================
    // REQUEST BODY
    // =================================================

    const requestBody = {
      template_name: "nexila_crm_lead_welcome",
      broadcast_name: "nexila_lead_created",
      parameters,
    };

    // =================================================
    // DEBUG LOGGING
    // =================================================

    console.log("=================================");
    console.log("LEAD WATI WHATSAPP REQUEST");
    console.log("=================================");

    console.log("WhatsApp Number:", whatsappNumber);
    console.log("Template:", requestBody.template_name);
    console.log("Lead Name:", name);
    console.log("Domain:", domain);
    console.log("Program:", program);
    console.log("Parameters:", JSON.stringify(parameters, null, 2));

    // =================================================
    // SEND REQUEST TO WATI
    // =================================================

    const response = await axios.post(
      url,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${WATI_API_KEY}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        timeout: 15000,
      }
    );

    // =================================================
    // SUCCESS
    // =================================================

    console.log("LEAD WATI MESSAGE SENT SUCCESSFULLY");
    console.log("Response:", response.data);

    return response.data;

  } catch (error) {

    // =================================================
    // ERROR
    // =================================================

    console.error("LEAD WATI WHATSAPP ERROR");
    console.error("Status:", error.response?.status);
    console.error("Response:", error.response?.data);
    console.error("Message:", error.message);

    return false;
  }
};

// =====================================================
// EXPORT
// =====================================================

module.exports = createLeadWatiMsg;