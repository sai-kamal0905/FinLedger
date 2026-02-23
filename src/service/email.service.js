require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});



// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"mia khalifa" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
async function sendTestEmail(usermail,name){
    const subject="Welcome to our banking app";
    const text=`Dear ${name},\n\nWelcome to our banking app! We're excited to have you on board. If you have any questions or need assistance, feel free to reach out to our support team.\n\nBest regards,\nThe Banking App Team`;
    const html=`<p>Dear ${name},</p><p>Welcome to our banking app! We're excited to have you on board. If you have any questions or need assistance, feel free to reach out to our support team.</p><p>Best regards,<br>The Banking App Team</p>`;
    sendEmail(usermail,subject,text,html);
}
  

async function sendtransactionEmail(usermail,name,amount,type){
    const subject="Transaction Alert";
    const text=`Dear ${name},\n\nYour account has been ${type} with an amount of ${amount}. If you have any questions or need assistance, feel free to reach out to our support team.\n\nBest regards,\nThe Banking App Team`;
    const html=`<p>Dear ${name},</p><p>Your account has been ${type} with an amount of ${amount}. If you have any questions or need assistance, feel free to reach out to our support team.</p><p>Best regards,<br>The Banking App Team</p>`;
    sendEmail(usermail,subject,text,html);
}
module.exports={sendTestEmail,sendtransactionEmail}