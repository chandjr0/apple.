import nodemailer from 'nodemailer';

/**
 * Email service for sending notifications
 */
class EmailService {
    constructor() {
        // Verify environment variables are available
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.error('Email configuration missing: EMAIL_USER or EMAIL_PASS not set');
        }

        this.transporter = nodemailer.createTransporter({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            secure: true,
            port: 465,
        });
    }

    /**
     * Send welcome email to new team member
     * @param {Object} userData - User data including email, firstName, lastName, password
     * @returns {Promise<Object>} Email sending result
     */
    async sendWelcomeEmail(userData) {
        try {
            const { email, firstName, lastName, password } = userData;

            // Validate email configuration
            if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
                throw new Error('Email configuration not found. Please check EMAIL_USER and EMAIL_PASS environment variables.');
            }

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: 'Welcome to AppleDot Studio - Your Account Credentials',
                html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="margin: 0; font-size: 28px;">Welcome to AppleDot Studio!</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">Your team member account has been created successfully</p>
            </div>
            
            <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-bottom: 20px;">Hello ${firstName} ${lastName},</h2>
              
              <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
                Welcome to AppleDot Studio Partner Center! Your team member account has been created successfully. 
                Below are your login credentials:
              </p>
              
              <div style="background: white; border: 2px solid #e9ecef; border-radius: 8px; padding: 20px; margin: 20px 0;">
                <h3 style="color: #333; margin-top: 0; margin-bottom: 15px;">🔐 Your Login Credentials</h3>
                <div style="margin-bottom: 15px;">
                  <strong style="color: #495057;">Email Address:</strong>
                  <span style="color: #6c757d; margin-left: 10px;">${email}</span>
                </div>
                <div style="margin-bottom: 15px;">
                  <strong style="color: #495057;">Password:</strong>
                  <span style="color: #6c757d; margin-left: 10px;">${password}</span>
                </div>
                <div style="margin-bottom: 15px;">
                  <strong style="color: #495057;">Role:</strong>
                  <span style="color: #6c757d; margin-left: 10px;">Team Member</span>
                </div>
              </div>
              
              <div style="background: #e7f3ff; border-left: 4px solid #007bff; padding: 15px; margin: 20px 0;">
                <h4 style="color: #007bff; margin-top: 0; margin-bottom: 10px;">🚀 Next Steps</h4>
                <ul style="color: #495057; margin: 0; padding-left: 20px;">
                  <li>Visit the login page to access your account</li>
                  <li>Change your password after first login for security</li>
                  <li>Complete your profile information</li>
                  <li>Review team assignments and permissions</li>
                </ul>
              </div>
              
              <div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0;">
                <h4 style="color: #856404; margin-top: 0; margin-bottom: 10px;">⚠️ Security Reminder</h4>
                <p style="color: #856404; margin: 0; line-height: 1.5;">
                  For your security, please change your password immediately after your first login. 
                  Never share your credentials with anyone.
                </p>
              </div>
              
              <div style="text-align: center; margin-top: 30px;">
                <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/signin" 
                   style="background: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
                  Login to Your Account
                </a>
              </div>
              
              <hr style="border: none; border-top: 1px solid #dee2e6; margin: 30px 0;">
              
              <p style="color: #6c757d; font-size: 14px; text-align: center; margin: 0;">
                If you have any questions or need assistance, please contact your team administrator or support team.
              </p>
            </div>
          </div>
        `,
            };

            const result = await this.transporter.sendMail(mailOptions);
            console.log('Welcome email sent successfully to:', email);
            return { success: true, messageId: result.messageId };
        } catch (error) {
            console.error('Error sending welcome email:', error);
            return { success: false, error: error.message };
        }
    }

    /**
     * Send notification email to admin about new team member
     * @param {Object} userData - User data including email, firstName, lastName
     * @returns {Promise<Object>} Email sending result
     */
    async sendAdminNotification(userData) {
        try {
            const { email, firstName, lastName } = userData;

            // Validate email configuration
            if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
                throw new Error('Email configuration not found. Please check EMAIL_USER and EMAIL_PASS environment variables.');
            }

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: process.env.EMAIL_USER, // Send to admin email
                subject: 'New Team Member Created - AppleDot Studio',
                html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="margin: 0; font-size: 28px;">New Team Member Created</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">A new team member has been added to AppleDot Studio</p>
            </div>
            
            <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-bottom: 20px;">Team Member Details</h2>
              
              <div style="background: white; border: 2px solid #e9ecef; border-radius: 8px; padding: 20px; margin: 20px 0;">
                <div style="margin-bottom: 15px;">
                  <strong style="color: #495057;">Name:</strong>
                  <span style="color: #6c757d; margin-left: 10px;">${firstName} ${lastName}</span>
                </div>
                <div style="margin-bottom: 15px;">
                  <strong style="color: #495057;">Email:</strong>
                  <span style="color: #6c757d; margin-left: 10px;">${email}</span>
                </div>
                <div style="margin-bottom: 15px;">
                  <strong style="color: #495057;">Role:</strong>
                  <span style="color: #6c757d; margin-left: 10px;">Team Member</span>
                </div>
                <div style="margin-bottom: 15px;">
                  <strong style="color: #495057;">Created At:</strong>
                  <span style="color: #6c757d; margin-left: 10px;">${new Date().toLocaleString()}</span>
                </div>
              </div>
              
              <div style="background: #e7f3ff; border-left: 4px solid #007bff; padding: 15px; margin: 20px 0;">
                <h4 style="color: #007bff; margin-top: 0; margin-bottom: 10px;">📧 Email Sent</h4>
                <p style="color: #495057; margin: 0; line-height: 1.5;">
                  A welcome email with login credentials has been automatically sent to the new team member.
                </p>
              </div>
              
              <hr style="border: none; border-top: 1px solid #dee2e6; margin: 30px 0;">
              
              <p style="color: #6c757d; font-size: 14px; text-align: center; margin: 0;">
                This is an automated notification. No action is required unless you need to review the team member's permissions.
              </p>
            </div>
          </div>
        `,
            };

            const result = await this.transporter.sendMail(mailOptions);
            console.log('Admin notification sent successfully');
            return { success: true, messageId: result.messageId };
        } catch (error) {
            console.error('Error sending admin notification:', error);
            return { success: false, error: error.message };
        }
    }
}

// Create and export a singleton instance
const emailService = new EmailService();
export default emailService; 