import dotenv from "dotenv";
dotenv.config();

const sendMail = async (to, otp) => {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const senderEmail = process.env.USER_EMAIL?.trim();

  if (!apiKey || !senderEmail) {
    throw new Error("BREVO_API_KEY or USER_EMAIL missing on server");
  }

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: { name: "VIRTUAL COURSES", email: senderEmail },
      to: [{ email: to }],
      subject: "Reset your password",
      htmlContent: `<p>Your OTP for Password Reset is <b>${otp}</b>. It expires in 5 minutes.</p>`,
    }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.message || `Email API failed with status ${response.status}`);
  }
};

export default sendMail;