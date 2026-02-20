# EmailJS Setup Instructions

This website uses EmailJS to handle form submissions. To activate the email functionality, follow these steps:

## 1. Create an EmailJS Account
- Visit [https://www.emailjs.com/](https://www.emailjs.com/)
- Sign up for a free account

## 2. Set Up Email Service
- Go to the Email Services section
- Add a new service (Gmail, Outlook, etc.)
- Note your **Service ID**

## 3. Create Email Templates
You need to create two templates:

### Template 1: Contact Form
- Go to Email Templates
- Create a new template
- Use these variables in your template:
  - `{{from_name}}` - Sender's name
  - `{{from_email}}` - Sender's email
  - `{{phone}}` - Phone number
  - `{{service}}` - Service interested in
  - `{{message}}` - Message content
  - `{{to_name}}` - Your organization name (Atharva Home Nursing)

### Template 2: Career Application Form
- Create another template
- Use these variables:
  - `{{from_name}}` - Applicant's name
  - `{{from_email}}` - Applicant's email
  - `{{phone}}` - Phone number
  - `{{position}}` - Position applied for
  - `{{experience}}` - Years of experience
  - `{{qualification}}` - Educational qualification
  - `{{message}}` - Additional information
  - `{{to_name}}` - HR Team

Note your **Template IDs** for both templates.

## 4. Get Your Public Key
- Go to Account > General
- Find your **Public Key** (also called User ID)

## 5. Update the Code
Replace the placeholder values in the following files:

### src/pages/Contact.jsx
Replace on line 37-42:
```javascript
await emailjs.send(
  'YOUR_SERVICE_ID',      // Replace with your Service ID
  'YOUR_TEMPLATE_ID',     // Replace with your Contact Form Template ID
  { ... },
  'YOUR_PUBLIC_KEY'       // Replace with your Public Key
);
```

### src/pages/Careers.jsx
Replace on line 63-68:
```javascript
await emailjs.send(
  'YOUR_SERVICE_ID',      // Replace with your Service ID
  'YOUR_TEMPLATE_ID',     // Replace with your Career Form Template ID
  { ... },
  'YOUR_PUBLIC_KEY'       // Replace with your Public Key
);
```

## 6. Test the Forms
- Open the Contact page and submit a test message
- Open the Careers page and submit a test application
- Check your email to verify you received the submissions

## Example Template Content

### Contact Form Template
```
Subject: New Contact Form Submission - {{service}}

Hello {{to_name}},

You have received a new contact form submission:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Service Interested In: {{service}}

Message:
{{message}}

---
Atharva Home Nursing Services
```

### Career Application Template
```
Subject: New Job Application - {{position}}

Hello {{to_name}},

You have received a new job application:

Applicant: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Position: {{position}}
Experience: {{experience}}
Qualification: {{qualification}}

Additional Information:
{{message}}

---
Atharva Home Nursing Services
```

## Free Tier Limits
- EmailJS free tier includes 200 emails per month
- For higher volume, consider upgrading to a paid plan

## Need Help?
- Visit [EmailJS Documentation](https://www.emailjs.com/docs/)
- Check the [EmailJS Dashboard](https://dashboard.emailjs.com/)
