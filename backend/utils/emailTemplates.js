function resetPasswordTemplate({ name, resetUrl }) {
  return `
  <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 10px;">
    <h2 style="color: #4f46e5;">Student Skill Exchange</h2>
    <p>Hello ${name},</p>
    <p>We received a request to reset your password. Click the button below to create a new one.</p>
    <p style="text-align: center; margin: 28px 0;">
      <a href="${resetUrl}" style="background: #4f46e5; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">Reset Password</a>
    </p>
    <p style="color: #6b7280; font-size: 13px;">This link will expire in 15 minutes.</p>
    <p style="color: #6b7280; font-size: 13px;">If you did not request this reset, you can safely ignore this email.</p>
    <p>— Student Skill Exchange Team</p>
  </div>`;
}

function welcomeTemplate({ name }) {
  return `
  <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 10px;">
    <h2 style="color: #4f46e5;">Welcome to Student Skill Exchange, ${name}!</h2>
    <p>Your account has been created. Complete your profile and add your skills to start getting matched with peers, learning paths, and job recommendations.</p>
  </div>`;
}

module.exports = { resetPasswordTemplate, welcomeTemplate };
