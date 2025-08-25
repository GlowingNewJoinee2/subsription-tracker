export const emailTemplates = [
    {
        label: 'Reminder 7 days before',
        generateSubject: (mailInfo) => `Early Renewal Reminder: ${mailInfo.subscriptionName} - Renewal in 7 days`,
        generateBody: (mailInfo) => `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Early Renewal Reminder - 7 Days</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: #e3f2fd; padding: 20px; border-radius: 8px; margin-bottom: 20px; border-left: 5px solid #2196f3; }
                    .content { background: white; padding: 20px; border-radius: 8px; border: 1px solid #e9ecef; }
                    .subscription-details { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 15px 0; }
                    .urgency { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 15px 0; }
                    .cta-button { display: inline-block; background: #2196f3; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 15px 0; }
                    .footer { text-align: center; margin-top: 30px; color: #6c757d; font-size: 14px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>📅 Early Renewal Reminder</h2>
                        <p style="margin: 0; color: #1976d2;"><strong>Your subscription renews in 7 days</strong></p>
                    </div>
                    
                    <div class="content">
                        <p>Hello <strong>${mailInfo.userName}</strong>,</p>
                        
                        <p>We wanted to give you an early heads up that your subscription <strong>${mailInfo.subscriptionName}</strong> is due for renewal on <strong>${mailInfo.renewalDate}</strong>.</p>
                        
                        <div class="urgency">
                            <p><strong>⏰ Time to Plan:</strong> You have a full week to review your subscription and make any necessary changes.</p>
                        </div>
                        
                        <div class="subscription-details">
                            <h3>Current Subscription Details:</h3>
                            <ul>
                                <li><strong>Plan:</strong> ${mailInfo.planName}</li>
                                <li><strong>Price:</strong> ${mailInfo.price}</li>
                                <li><strong>Payment Method:</strong> ${mailInfo.paymentMethod}</li>
                                <li><strong>Renewal Date:</strong> ${mailInfo.renewalDate}</li>
                            </ul>
                        </div>
                        
                        <p>This early reminder gives you plenty of time to:</p>
                        <ul>
                            <li>Review your current plan and usage</li>
                            <li>Consider upgrading or downgrading if needed</li>
                            <li>Update payment information if required</li>
                            <li>Contact support with any questions</li>
                        </ul>
                        
                        <a href="#" class="cta-button">Review & Manage Subscription</a>
                        
                        <p>If you have any questions or need assistance, our support team is here to help!</p>
                        
                        <p>Best regards,<br>Your Subscription Team</p>
                    </div>
                    
                    <div class="footer">
                        <p>This is an automated reminder. Please do not reply to this email.</p>
                    </div>
                </div>
            </body>
            </html>
        `
    },
    {
        label: 'Reminder 4 days before',
        generateSubject: (mailInfo) => `Renewal Reminder: ${mailInfo.subscriptionName} - Renewal in 4 days`,
        generateBody: (mailInfo) => `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Renewal Reminder - 4 Days</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: #fff8e1; padding: 20px; border-radius: 8px; margin-bottom: 20px; border-left: 5px solid #ff9800; }
                    .content { background: white; padding: 20px; border-radius: 8px; border: 1px solid #e9ecef; }
                    .subscription-details { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 15px 0; }
                    .urgency { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 15px 0; }
                    .cta-button { display: inline-block; background: #ff9800; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 15px 0; }
                    .footer { text-align: center; margin-top: 30px; color: #6c757d; font-size: 14px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>⏰ Renewal Reminder</h2>
                        <p style="margin: 0; color: #f57c00;"><strong>Your subscription renews in 4 days</strong></p>
                    </div>
                    
                    <div class="content">
                        <p>Hello <strong>${mailInfo.userName}</strong>,</p>
                        
                        <p>Just a friendly reminder that your subscription <strong>${mailInfo.subscriptionName}</strong> will automatically renew on <strong>${mailInfo.renewalDate}</strong>.</p>
                        
                        <div class="urgency">
                            <p><strong>📋 Action Required:</strong> Please review your subscription details and ensure everything is up to date.</p>
                        </div>
                        
                        <div class="subscription-details">
                            <h3>Subscription Summary:</h3>
                            <ul>
                                <li><strong>Plan:</strong> ${mailInfo.planName}</li>
                                <li><strong>Price:</strong> ${mailInfo.price}</li>
                                <li><strong>Payment Method:</strong> ${mailInfo.paymentMethod}</li>
                                <li><strong>Renewal Date:</strong> ${mailInfo.renewalDate}</li>
                            </ul>
                        </div>
                        
                        <p><strong>What happens next?</strong></p>
                        <ul>
                            <li>Your subscription will automatically renew in 4 days</li>
                            <li>Payment will be processed using your current payment method</li>
                            <li>You'll receive a confirmation email once renewed</li>
                        </ul>
                        
                        <a href="#" class="cta-button">Update Subscription Details</a>
                        
                        <p>Need to make changes? Contact our support team for assistance.</p>
                        
                        <p>Best regards,<br>Your Subscription Team</p>
                    </div>
                    
                    <div class="footer">
                        <p>This is an automated reminder. Please do not reply to this email.</p>
                    </div>
                </div>
            </body>
            </html>
        `
    },
    {
        label: 'Reminder 2 days before',
        generateSubject: (mailInfo) => `Final Renewal Notice: ${mailInfo.subscriptionName} - Renewal in 2 days`,
        generateBody: (mailInfo) => `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Final Renewal Notice - 2 Days</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: #ffebee; padding: 20px; border-radius: 8px; margin-bottom: 20px; border-left: 5px solid #f44336; }
                    .content { background: white; padding: 20px; border-radius: 8px; border: 1px solid #e9ecef; }
                    .subscription-details { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 15px 0; }
                    .urgency { background: #ffebee; border: 1px solid #ffcdd2; padding: 15px; border-radius: 5px; margin: 15px 0; }
                    .cta-button { display: inline-block; background: #f44336; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 15px 0; }
                    .footer { text-align: center; margin-top: 30px; color: #6c757d; font-size: 14px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>🚨 Final Renewal Notice</h2>
                        <p style="margin: 0; color: #d32f2f;"><strong>Your subscription renews in 2 days</strong></p>
                    </div>
                    
                    <div class="content">
                        <p>Hello <strong>${mailInfo.userName}</strong>,</p>
                        
                        <p>This is your final notice that your subscription <strong>${mailInfo.subscriptionName}</strong> will automatically renew in just <strong>2 days</strong> on <strong>${mailInfo.renewalDate}</strong>.</p>
                        
                        <div class="urgency">
                            <p><strong>⚠️ Important:</strong> If you need to make any changes to your subscription, please act now to avoid any service interruptions.</p>
                        </div>
                        
                        <div class="subscription-details">
                            <h3>Final Subscription Details:</h3>
                            <ul>
                                <li><strong>Plan:</strong> ${mailInfo.planName}</li>
                                <li><strong>Price:</strong> ${mailInfo.price}</li>
                                <li><strong>Payment Method:</strong> ${mailInfo.paymentMethod}</li>
                                <li><strong>Renewal Date:</strong> ${mailInfo.renewalDate}</li>
                            </ul>
                        </div>
                        
                        <p><strong>Last chance to:</strong></p>
                        <ul>
                            <li>Cancel or modify your subscription</li>
                            <li>Update payment information</li>
                            <li>Change your plan</li>
                            <li>Contact support for assistance</li>
                        </ul>
                        
                        <a href="#" class="cta-button">Manage Subscription Now</a>
                        
                        <p><strong>Note:</strong> After renewal, changes will apply to your next billing cycle.</p>
                        
                        <p>Best regards,<br>Your Subscription Team</p>
                    </div>
                    
                    <div class="footer">
                        <p>This is an automated reminder. Please do not reply to this email.</p>
                    </div>
                </div>
            </body>
            </html>
        `
    },
    {
        label: 'Reminder 1 day before',
        generateSubject: (mailInfo) => `URGENT: ${mailInfo.subscriptionName} Renews Tomorrow`,
        generateBody: (mailInfo) => `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>URGENT: Renewal Tomorrow</title>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: #d32f2f; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
                    .content { background: white; padding: 20px; border-radius: 8px; border: 1px solid #e9ecef; }
                    .subscription-details { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 15px 0; }
                    .urgency { background: #ffebee; border: 2px solid #f44336; padding: 15px; border-radius: 5px; margin: 15px 0; }
                    .cta-button { display: inline-block; background: #d32f2f; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 15px 0; font-weight: bold; }
                    .footer { text-align: center; margin-top: 30px; color: #6c757d; font-size: 14px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>🔥 URGENT: Renewal Tomorrow</h2>
                        <p style="margin: 0; opacity: 0.9;"><strong>Your subscription renews TOMORROW</strong></p>
                    </div>
                    
                    <div class="content">
                        <p>Hello <strong>${mailInfo.userName}</strong>,</p>
                        
                        <p><strong>URGENT:</strong> Your subscription <strong>${mailInfo.subscriptionName}</strong> will automatically renew <strong>TOMORROW</strong> on <strong>${mailInfo.renewalDate}</strong>.</p>
                        
                        <div class="urgency">
                            <p><strong>🚨 CRITICAL:</strong> This is your final opportunity to make any changes before automatic renewal. After tomorrow, changes will apply to your next billing cycle.</p>
                        </div>
                        
                        <div class="subscription-details">
                            <h3>Final Subscription Details:</h3>
                            <ul>
                                <li><strong>Plan:</strong> ${mailInfo.planName}</li>
                                <li><strong>Price:</strong> ${mailInfo.price}</li>
                                <li><strong>Payment Method:</strong> ${mailInfo.paymentMethod}</li>
                                <li><strong>Renewal Date:</strong> ${mailInfo.renewalDate}</li>
                            </ul>
                        </div>
                        
                        <p><strong>Immediate action required if you want to:</strong></p>
                        <ul>
                            <li>Cancel your subscription</li>
                            <li>Change your plan</li>
                            <li>Update payment information</li>
                            <li>Pause your subscription</li>
                        </ul>
                        
                        <a href="#" class="cta-button">⚠️ ACT NOW - Manage Subscription</a>
                        
                        <p><strong>Support:</strong> If you need immediate assistance, contact our support team right away.</p>
                        
                        <p>Best regards,<br>Your Subscription Team</p>
                    </div>
                    
                    <div class="footer">
                        <p>This is an automated reminder. Please do not reply to this email.</p>
                    </div>
                </div>
            </body>
            </html>
        `
    }
];
