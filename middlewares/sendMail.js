import { createTransport } from "nodemailer";
const sendMail = async (email, subject, data) => {
  const transport = createTransport({
    host: "smtp.gmail.com",
    port: 465,
    auth: {
      user: process.env.Gmail,
      pass: process.env.Password,
    },
  });
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>OTP Verification</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f4; font-family: Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding: 40px 10px;">
        <table width="100%" max-width="600px" style="background: #ffffff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 30px; text-align: center;">
          <tr>
            <td>
              <h1 style="color: #4b0082; margin-bottom: 10px;">🔐 Verify Your Email</h1>
              <p style="color: #555; font-size: 16px; margin-bottom: 20px;">
                Hello <strong>${data.name}</strong>,
              </p>
              <p style="color: #555; font-size: 16px; margin-bottom: 30px;">
                Your one-time password (OTP) for account verification is:
              </p>
              <p style="font-size: 36px; font-weight: bold; color: #7b68ee; letter-spacing: 4px; margin-bottom: 40px;">
                ${data.otp}
              </p>
              <p style="font-size: 14px; color: #999;">
                This OTP is valid for only 5 minutes. If you did not request this, please ignore the email.
              </p>
            </td>
          </tr>
        </table>
        <p style="font-size: 12px; color: #aaa; margin-top: 20px;">
          &copy; ${new Date().getFullYear()} Learnify. All rights reserved.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
`;
  await transport.sendMail({
    from: process.env.Gmail,
    to: email, //kis email par message send karna hai
    subject: subject,
    html,
  });
};
export default sendMail;
