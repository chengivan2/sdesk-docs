import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Code, Copy, ExternalLink, Info, AlertTriangle } from 'lucide-react';

interface DocumentationContentProps {
  pageId: string;
}

const documentationPages = {
  'getting-started': {
    title: 'Getting Started',
    content: `# Getting Started

Welcome to the SafariDesk documentation! This comprehensive guide will help you get up and running with our powerful ticketing system in no time.

## What is SafariDesk?

SafariDesk is a modern, cloud-based ticketing system designed to streamline customer support, internal IT requests, and project management workflows. Built with scalability and ease of use in mind, it helps teams of all sizes manage their support operations efficiently.

### Key Features

- **Smart Ticket Routing**: Automatically assign tickets based on categories, priorities, and team availability
- **Real-time Collaboration**: Team members can collaborate on tickets with internal notes and mentions
- **Custom Workflows**: Design workflows that match your organization's processes
- **Advanced Analytics**: Gain insights into team performance and customer satisfaction
- **API-First Design**: Integrate with your existing tools and systems

## Quick Setup

Getting started with TicketPro is straightforward:

### 1. Account Creation
1. Sign up for a SafariDesk account at our registration page
2. Verify your email address
3. Complete the initial setup wizard

**Account Setup Interface:**

{{IMAGE_PLACEHOLDER:account-setup-wizard.png|Screenshot of SafariDesk account setup wizard|w-full max-w-2xl mx-auto rounded-lg shadow-lg}}

### 2. Team Setup
- Invite team members to your workspace
- Assign roles and permissions
- Create departments and groups

### 3. Configuration
- Set up ticket categories and priorities
- Configure your brand settings
- Customize email templates

**Main Dashboard Overview:**

{{IMAGE_PLACEHOLDER:main-dashboard.png|SafariDesk main dashboard showing key metrics and navigation|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

## Next Steps

Now that you have the basics covered, explore these topics:

- **[Creating Tickets](#)**: Learn how to create and manage tickets
- **[User Management](#)**: Set up users, roles, and permissions
- **[Workflows](#)**: Configure custom workflows for your team
- **[Integrations](#)**: Connect with your favorite tools`
  },
  
  'creating-tickets': {
    title: 'Creating Tickets',
    content: `# Creating Tickets

Learn how to create, manage, and track tickets efficiently in SafariDesk.

## Creating a New Ticket

There are several ways to create tickets in SafariDesk:

### Via Web Interface

1. Click the **"New Ticket"** button in the main dashboard
2. Fill in the required information:
   - **Subject**: A clear, descriptive title
   - **Description**: Detailed explanation of the issue or request
   - **Priority**: Set the urgency level (Low, Medium, High, Critical)
   - **Category**: Choose the appropriate category
   - **Assignee**: Select a team member (optional)

**Create New Ticket Form:**

{{IMAGE_PLACEHOLDER:create-ticket-form.png|SafariDesk ticket creation form interface|w-full max-w-3xl mx-auto rounded-lg shadow-lg}}

### Via Email

Customers can create tickets by sending emails to your support address:

\`\`\`
support@yourcompany.com
\`\`\`

The system automatically:
- Creates a ticket from the email content
- Sets the customer as the requester
- Sends a confirmation with the ticket number

### Via API

For programmatic ticket creation:

**API Integration Example:**

{{IMAGE_PLACEHOLDER:api-integration.png|SafariDesk API integration dashboard showing endpoint configuration|w-full max-w-3xl mx-auto rounded-lg shadow-lg}}

## Ticket Fields

### Required Fields
- **Subject**: Brief description of the issue
- **Description**: Detailed explanation
- **Requester**: Person reporting the issue

### Optional Fields
- **Priority**: Low, Medium, High, Critical
- **Category**: Bug, Feature Request, Question, etc.
- **Tags**: Custom labels for organization
- **Due Date**: When the ticket should be resolved
- **Attachments**: Files, screenshots, logs

## Best Practices

### Writing Effective Tickets

1. **Clear Subject Lines**: Use descriptive titles that explain the issue
2. **Detailed Descriptions**: Include steps to reproduce, expected vs actual behavior
3. **Attachments**: Add screenshots, error logs, or relevant files
4. **Proper Categorization**: Choose the right category and priority

### Examples

**Good Subject**: "Login form validation error on registration page"
**Poor Subject**: "Website broken"

**Good Description**:
\`\`\`
Steps to reproduce:
1. Go to registration page
2. Enter invalid email format
3. Click submit

Expected: Error message should appear
Actual: Page crashes with 500 error
\`\`\`

## Ticket Lifecycle

Understanding how tickets move through your system:

**Ticket Status Workflow:**

{{IMAGE_PLACEHOLDER:ticket-workflow.png|SafariDesk ticket workflow diagram showing status transitions|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

### 1. New
Ticket has been created but not yet assigned

### 2. Assigned  
Ticket has been assigned to a team member

### 3. In Progress
Work has begun on the ticket

### 4. Pending
Waiting for additional information or external dependency

### 5. Resolved
Issue has been fixed, awaiting customer confirmation

### 6. Closed
Ticket is complete and archived`
  },

  'ticket-workflows': {
    title: 'Ticket Workflows',
    content: `# Ticket Workflows

Configure custom workflows to match your organization's support processes and ensure consistent ticket handling.

## Understanding Workflows

Workflows define how tickets move through different stages in your support process. They automate routine tasks and ensure nothing falls through the cracks.

### Default Workflow

SafariDesk comes with a standard workflow:

**Default Workflow Visualization:**

{{IMAGE_PLACEHOLDER:default-workflow.png|SafariDesk default ticket workflow interface|w-full max-w-3xl mx-auto rounded-lg shadow-lg}}

## Custom Workflows

Create workflows tailored to your specific needs:

**Custom Workflow Builder:**

{{IMAGE_PLACEHOLDER:workflow-builder.png|SafariDesk workflow builder interface with drag-and-drop states|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

### Workflow Components

#### States
Define the stages a ticket can be in:
- **New**: Freshly created tickets
- **Triaged**: Initial assessment complete
- **Assigned**: Ticket assigned to team member
- **In Progress**: Work actively happening
- **Pending Customer**: Waiting for customer response
- **Pending Internal**: Waiting for internal team
- **Resolved**: Solution implemented
- **Closed**: Ticket complete

#### Transitions
Rules that define how tickets move between states:
- **Auto-assign**: Automatically assign based on category
- **Escalation**: Move high-priority tickets after time limits
- **Customer Response**: Change status when customer replies

### Workflow Rules

#### Time-based Rules
- **SLA Breaches**: Escalate tickets nearing deadline
- **Auto-close**: Close resolved tickets after X days
- **Reminder Notifications**: Send updates at intervals

#### Condition-based Rules
- **Priority Escalation**: Critical tickets skip queue
- **Department Routing**: Route based on category
- **Customer Type**: VIP customers get priority

## Creating Workflows

### Step 1: Define States
1. Go to **Admin → Workflows**
2. Click **"New Workflow"**
3. Add your custom states
4. Set state properties (color, icon, description)

### Step 2: Configure Transitions
1. Define which states can transition to others
2. Set conditions for automatic transitions
3. Configure required fields for each transition

### Step 3: Set Rules
1. Add automation rules
2. Configure notifications
3. Set SLA timers

## Workflow Examples

### IT Support Workflow
\`\`\`
New → Triaged → Assigned → In Progress → Testing → Deployed → Closed
\`\`\`

**Rules**:
- Critical issues skip triage
- Testing required for system changes
- Deployment notifications sent automatically

### Customer Success Workflow
\`\`\`
New → Qualified → Engaged → Resolved → Follow-up → Closed
\`\`\`

**Rules**:
- VIP customers automatically qualified
- Follow-up required for all resolutions
- CSAT survey sent on closure

### Bug Tracking Workflow
\`\`\`
Reported → Confirmed → Assigned → In Development → Code Review → Testing → Released
\`\`\`

**Rules**:
- Confirmation requires reproduction steps
- Code review mandatory for all fixes
- Release notes generated automatically

## Advanced Features

### Conditional Logic
Create complex rules using conditions:

\`\`\`javascript
if (ticket.priority === 'critical' && ticket.category === 'security') {
  assignTo('security-team');
  notify('security-alerts');
  setSLA(2, 'hours');
}
\`\`\`

### Workflow Templates
Use pre-built templates for common scenarios:
- **ITIL Standard**: IT service management workflows
- **Agile Support**: Development team workflows  
- **Customer Success**: Account management workflows

### Integration Actions
Trigger external actions during workflow transitions:
- Send Slack notifications
- Create GitHub issues
- Update CRM records
- Generate reports`
  },

  'user-management': {
    title: 'User Management',
    content: `# User Management

Manage users, roles, and permissions to control access and maintain security in your SafariDesk instance.

**User Management Dashboard:**

{{IMAGE_PLACEHOLDER:user-management.png|SafariDesk user management interface showing user list and role assignments|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

## User Types

### Agents
Internal team members who handle tickets:
- Can view and respond to tickets
- Access to admin features based on role
- Can use internal notes and automation

### Customers
External users who submit tickets:
- Can create and view their own tickets
- Limited access to customer portal
- Can track ticket progress and add comments

### Administrators
Full access to system configuration:
- User management capabilities
- System settings and configuration
- Billing and subscription management

## Adding Users

### Individual Users
1. Go to **Admin → Users**
2. Click **"Add User"**
3. Enter user information:
   - Full name
   - Email address
   - Role assignment
   - Department/group
4. Send invitation email

### Bulk Import
Upload CSV files for multiple users:

\`\`\`csv
name,email,role,department
John Smith,john@company.com,agent,support
Jane Doe,jane@company.com,admin,it
\`\`\`

### SSO Integration
Connect with identity providers:
- **Active Directory**: Enterprise directory sync
- **Google Workspace**: Google account integration
- **SAML 2.0**: Generic SAML provider support

## Roles and Permissions

### Default Roles

#### Administrator
- Full system access
- User management
- Configuration changes
- Billing management

#### Manager  
- Team oversight
- Reporting access
- Limited configuration
- User role assignment

#### Agent
- Ticket handling
- Customer communication
- Basic reporting
- Personal settings

#### Customer
- Ticket submission
- Progress tracking
- Portal access only

### Custom Roles

Create roles tailored to your organization:

**Role Management Interface:**

{{IMAGE_PLACEHOLDER:roles-permissions.png|SafariDesk role and permissions configuration screen|w-full max-w-3xl mx-auto rounded-lg shadow-lg}}

1. **Define Permissions**: Choose from available permissions
2. **Set Scope**: Department, group, or global access
3. **Configure Features**: Enable/disable specific features
4. **Assign Users**: Add users to the custom role

### Permission Categories

#### Ticket Permissions
- **View Tickets**: See tickets in assigned queues
- **Edit Tickets**: Modify ticket information
- **Delete Tickets**: Remove tickets from system
- **Assign Tickets**: Change ticket assignee
- **Close Tickets**: Mark tickets as resolved

#### Admin Permissions
- **User Management**: Add/edit/remove users
- **Role Management**: Create and modify roles
- **System Settings**: Configure global settings
- **Integration Management**: Set up external connections

#### Reporting Permissions
- **View Reports**: Access to standard reports
- **Create Reports**: Build custom reports
- **Export Data**: Download report data
- **Dashboard Access**: View analytics dashboards

## Groups and Departments

### Organizing Teams

#### Departments
Logical groupings based on function:
- **Support**: Customer-facing support team
- **IT**: Internal IT support
- **Sales**: Pre-sales and account management
- **Development**: Product development team

#### Groups
Project or skill-based groupings:
- **Level 1 Support**: First-line support agents
- **Security Team**: Security incident response
- **VIP Support**: High-value customer support

### Group Management

1. **Create Groups**: Define group name and description
2. **Set Permissions**: Assign group-level permissions
3. **Add Members**: Assign users to groups
4. **Configure Routing**: Set up automatic ticket routing

## Security Features

### Password Policies
- Minimum length requirements
- Complexity requirements (special characters, numbers)
- Expiration policies
- Previous password restrictions

### Two-Factor Authentication
- SMS-based 2FA
- App-based TOTP (Google Authenticator)
- Email-based verification
- Backup codes for recovery

### Session Management
- Automatic logout after inactivity
- Concurrent session limits
- Device tracking and management
- Suspicious activity detection

### Audit Logging
Track all user activities:
- Login/logout events
- Ticket modifications
- Setting changes
- Data exports

## Best Practices

### User Provisioning
1. **Just-in-Time Access**: Provide minimum necessary permissions
2. **Regular Reviews**: Audit user access quarterly
3. **Automated Cleanup**: Remove inactive users automatically
4. **Clear Naming**: Use consistent naming conventions

### Role Design
1. **Principle of Least Privilege**: Start with minimal access
2. **Separation of Duties**: Avoid conflicting permissions
3. **Regular Updates**: Adjust roles as organization evolves
4. **Clear Documentation**: Document role purposes and permissions`
  },

  'api-reference': {
    title: 'API Reference',
    content: `# API Reference

Complete reference for integrating with the SafariDesk REST API.

**API Documentation Interface:**

{{IMAGE_PLACEHOLDER:api-docs.png|SafariDesk API documentation interface with endpoint explorer|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

## Authentication

All API requests must be authenticated using an API token.

### Getting Your API Token

**API Token Generation:**

{{IMAGE_PLACEHOLDER:api-token-generation.png|SafariDesk API token generation interface|w-full max-w-3xl mx-auto rounded-lg shadow-lg}}

1. Go to **Settings → API Tokens**
2. Click **"Generate New Token"**
3. Set permissions and expiration
4. Copy the token (displayed only once)

## Base URL

All API endpoints are relative to:
**https://api.safaridesk.com/v1**

## Rate Limiting

- **Standard**: 1000 requests per hour
- **Premium**: 5000 requests per hour
- **Enterprise**: 10000 requests per hour

Rate limit headers included in responses:
\`\`\`
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200
\`\`\`

## Tickets

### List Tickets

\`\`\`http
GET /tickets
\`\`\`

**Query Parameters:**
- \`status\` (string): Filter by status
- \`priority\` (string): Filter by priority  
- \`assignee\` (string): Filter by assignee ID
- \`created_after\` (string): ISO date filter
- \`limit\` (integer): Number of results (max 100)
- \`offset\` (integer): Pagination offset

**Example:**
\`\`\`bash
curl -H "Authorization: Bearer YOUR_TOKEN" \\
     "https://api.safaridesk.com/v1/tickets?status=open&limit=50"
\`\`\`

**Response:**
\`\`\`json
{
  "tickets": [
    {
      "id": "tick_123",
      "subject": "Website login issue",
      "description": "User cannot access account",
      "status": "open",
      "priority": "high",
      "created_at": "2023-12-01T10:30:00Z",
      "updated_at": "2023-12-01T14:15:00Z",
      "assignee": {
        "id": "user_456",
        "name": "John Smith",
        "email": "john@company.com"
      },
      "requester": {
        "id": "user_789",
        "name": "Jane Doe", 
        "email": "jane@customer.com"
      }
    }
  ],
  "meta": {
    "total": 150,
    "limit": 50,
    "offset": 0
  }
}
\`\`\`

### Create Ticket

\`\`\`http
POST /tickets
\`\`\`

**Request Body:**
\`\`\`json
{
  "subject": "Cannot access dashboard",
  "description": "Getting 500 error when trying to log in",
  "priority": "high",
  "category": "bug",
  "requester_email": "user@example.com",
  "tags": ["login", "dashboard"]
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": "tick_124",
  "subject": "Cannot access dashboard",
  "status": "new",
  "created_at": "2023-12-01T15:30:00Z",
  "ticket_number": "SD-2023-001024"
}
\`\`\`

### Update Ticket

\`\`\`http
PUT /tickets/{ticket_id}
\`\`\`

**Request Body:**
\`\`\`json
{
  "status": "in_progress",
  "assignee_id": "user_456",
  "priority": "medium"
}
\`\`\`

### Get Ticket

\`\`\`http
GET /tickets/{ticket_id}
\`\`\`

## Comments

### Add Comment

\`\`\`http
POST /tickets/{ticket_id}/comments
\`\`\`

**Request Body:**
\`\`\`json
{
  "body": "I've started investigating this issue",
  "internal": true
}
\`\`\`

### List Comments

\`\`\`http
GET /tickets/{ticket_id}/comments
\`\`\`

## Users

### List Users

\`\`\`http
GET /users
\`\`\`

### Create User

\`\`\`http
POST /users
\`\`\`

**Request Body:**
\`\`\`json
{
  "name": "New Agent",
  "email": "agent@company.com",
  "role": "agent",
  "department": "support"
}
\`\`\`

## Webhooks

### Create Webhook

\`\`\`http
POST /webhooks
\`\`\`

**Request Body:**
\`\`\`json
{
  "url": "https://your-app.com/webhook",
  "events": ["ticket.created", "ticket.updated"],
  "secret": "your-webhook-secret"
}
\`\`\`

### Webhook Events

Available events:
- \`ticket.created\`
- \`ticket.updated\`
- \`ticket.assigned\`
- \`ticket.closed\`
- \`comment.added\`

**Webhook Payload:**
\`\`\`json
{
  "event": "ticket.created",
  "timestamp": "2023-12-01T15:30:00Z",
  "data": {
    "ticket": {
      "id": "tick_125",
      "subject": "New issue reported"
    }
  }
}
\`\`\`

## Error Handling

### HTTP Status Codes
- \`200\` - Success
- \`201\` - Created
- \`400\` - Bad Request
- \`401\` - Unauthorized
- \`403\` - Forbidden
- \`404\` - Not Found
- \`429\` - Rate Limited
- \`500\` - Internal Server Error

### Error Response Format
\`\`\`json
{
  "error": {
    "code": "validation_failed",
    "message": "Required field missing",
    "details": {
      "field": "subject",
      "requirement": "Subject is required"
    }
  }
}
\`\`\`

## SDK Libraries

**SDK Libraries Interface:**

{{IMAGE_PLACEHOLDER:sdk-libraries.png|SafariDesk SDK documentation with code examples|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

Official SDKs available for:
- **JavaScript/Node.js**: \`npm install safaridesk-sdk\`
- **Python**: \`pip install safaridesk\`
- **PHP**: \`composer require safaridesk/sdk\`
- **Ruby**: \`gem install safaridesk\``
  },

  'webhooks': {
    title: 'Webhooks',
    content: `# Webhooks

Set up real-time notifications for ticket events and system updates using webhooks.

## What are Webhooks?

Webhooks allow SafariDesk to send HTTP POST requests to your application when specific events occur. This enables real-time integration with your existing systems and workflows.

**Webhooks Configuration Interface:**

{{IMAGE_PLACEHOLDER:webhooks-setup.png|SafariDesk webhooks configuration interface|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

## Setting Up Webhooks

### Creating a Webhook

1. Go to **Admin → Integrations → Webhooks**
2. Click **"New Webhook"**
3. Configure webhook settings:
   - **URL**: Your endpoint URL
   - **Events**: Which events to listen for
   - **Secret**: Optional signing secret
   - **Active**: Enable/disable the webhook

**Webhook Event Configuration:**

{{IMAGE_PLACEHOLDER:webhook-events.png|SafariDesk webhook events selection interface|w-full max-w-3xl mx-auto rounded-lg shadow-lg}}

### Webhook Configuration

**Example webhook setup:**

{{IMAGE_PLACEHOLDER:webhook-configuration.png|SafariDesk webhook configuration form example|w-full max-w-3xl mx-auto rounded-lg shadow-lg}}

## Available Events

### Ticket Events
- \`ticket.created\` - New ticket created
- \`ticket.updated\` - Ticket properties changed
- \`ticket.assigned\` - Ticket assigned to user
- \`ticket.status_changed\` - Status transition
- \`ticket.priority_changed\` - Priority modified
- \`ticket.closed\` - Ticket marked as closed
- \`ticket.reopened\` - Closed ticket reopened

### Comment Events
- \`comment.added\` - New comment posted
- \`comment.updated\` - Comment edited
- \`comment.deleted\` - Comment removed

### User Events
- \`user.created\` - New user added
- \`user.updated\` - User profile changed
- \`user.deactivated\` - User account disabled

### System Events
- \`sla.breached\` - SLA deadline missed
- \`escalation.triggered\` - Automatic escalation
- \`workflow.completed\` - Workflow finished

## Webhook Payload

### Standard Format

All webhooks use this structure:

\`\`\`json
{
  "id": "evt_abc123",
  "event": "ticket.created",
  "timestamp": "2023-12-01T15:30:00Z",
  "api_version": "v1",
  "data": {
    "object": {
      
    }
  }
}
\`\`\`

### Ticket Created Example

\`\`\`json
{
  "id": "evt_ticket_created_123",
  "event": "ticket.created",
  "timestamp": "2023-12-01T15:30:00Z",
  "api_version": "v1",
  "data": {
    "object": {
      "id": "tick_456",
      "subject": "Login issue on mobile app",
      "description": "Cannot authenticate using Touch ID",
      "status": "new",
      "priority": "high",
      "category": "bug",
      "created_at": "2023-12-01T15:30:00Z",
      "requester": {
        "id": "user_789",
        "name": "Sarah Wilson",
        "email": "sarah@customer.com"
      },
      "assignee": null,
      "tags": ["mobile", "authentication"]
    }
  }
}
\`\`\`

### Comment Added Example

\`\`\`json
{
  "id": "evt_comment_added_456",
  "event": "comment.added", 
  "timestamp": "2023-12-01T16:15:00Z",
  "api_version": "v1",
  "data": {
    "object": {
      "id": "comment_789",
      "ticket_id": "tick_456",
      "body": "I've reproduced this issue and will investigate further",
      "internal": true,
      "author": {
        "id": "user_321",
        "name": "Mike Johnson",
        "email": "mike@company.com"
      },
      "created_at": "2023-12-01T16:15:00Z"
    }
  }
}
\`\`\`

## Implementing Webhook Endpoints

### Basic Endpoint (Node.js/Express)

\`\`\`javascript
app.post('/webhooks/ticketpro', (req, res) => {
  const event = req.body;
  
  console.log(\`Received event: \${event.event}\`);
  
  switch (event.event) {
    case 'ticket.created':
      handleNewTicket(event.data.object);
      break;
    case 'ticket.assigned':
      notifyAssignee(event.data.object);
      break;
    case 'sla.breached':
      escalateTicket(event.data.object);
      break;
  }
  
  res.status(200).send('OK');
});

function handleNewTicket(ticket) {

}
\`\`\`

### Webhook Security

#### Verify Webhook Signatures

\`\`\`javascript
const crypto = require('crypto');

function verifyWebhook(payload, signature, secret) {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
    
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

app.post('/webhooks/ticketpro', (req, res) => {
  const signature = req.headers['x-ticketpro-signature'];
  const payload = JSON.stringify(req.body);
  
  if (!verifyWebhook(payload, signature, process.env.WEBHOOK_SECRET)) {
    return res.status(401).send('Invalid signature');
  }
  
  // Process webhook...
});
\`\`\`

#### IP Allowlisting

Webhook requests come from these IP ranges:
\`\`\`
203.0.113.0/24
198.51.100.0/24
\`\`\`

## Common Integration Patterns

### Slack Notifications

\`\`\`javascript
async function sendSlackNotification(ticket) {
  const webhook_url = process.env.SLACK_WEBHOOK_URL;
  
  const message = {
    text: \`New ticket: \${ticket.subject}\`,
    attachments: [{
      color: ticket.priority === 'high' ? 'danger' : 'good',
      fields: [
        { title: 'Priority', value: ticket.priority, short: true },
        { title: 'Status', value: ticket.status, short: true },
        { title: 'Requester', value: ticket.requester.name, short: true }
      ]
    }]
  };
  
  await fetch(webhook_url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message)
  });
}
\`\`\`

### CRM Synchronization

\`\`\`javascript
async function syncToCRM(ticket) {
  // Update customer record with support interaction
  await crm.contacts.update(ticket.requester.email, {
    last_support_contact: ticket.created_at,
    open_tickets_count: await getOpenTicketsCount(ticket.requester.id)
  });
  
  // Create activity record
  await crm.activities.create({
    type: 'support_ticket',
    contact_id: ticket.requester.id,
    subject: ticket.subject,
    priority: ticket.priority
  });
}
\`\`\`

## Testing Webhooks

### Webhook Testing Tool

Use our webhook testing tool:
1. Go to **Admin → Webhooks**
2. Select your webhook
3. Click **"Test Webhook"**
4. Choose an event to simulate
5. View the request/response

### Local Testing with ngrok

\`\`\`bash
# Install ngrok
npm install -g ngrok

# Expose local server
ngrok http 3000

# Use the https URL for webhook endpoint
https://abc123.ngrok.io/webhooks/ticketpro
\`\`\`

## Webhook Retry Logic

### Automatic Retries
- Failed webhooks are retried up to 3 times
- Exponential backoff: 1s, 4s, 16s
- 2xx status codes considered successful
- Timeouts after 30 seconds

### Manual Retry
- View failed webhooks in admin panel
- Manually retry individual events
- Bulk retry for system outages

## Best Practices

### Endpoint Implementation
1. **Respond Quickly**: Return 2xx status immediately
2. **Idempotency**: Handle duplicate events gracefully
3. **Error Handling**: Log errors but don't fail the webhook
4. **Async Processing**: Queue heavy processing for later

### Security
1. **Verify Signatures**: Always validate webhook signatures
2. **Use HTTPS**: Never use HTTP endpoints
3. **IP Filtering**: Restrict to TicketPro IP ranges
4. **Rate Limiting**: Implement rate limiting on your endpoint

### Monitoring
1. **Log Events**: Keep webhook event logs
2. **Monitor Failures**: Alert on failed webhooks
3. **Track Performance**: Monitor processing times
4. **Health Checks**: Regular endpoint health monitoring`
  },

  'analytics': {
    title: 'Analytics & Reporting',
    content: `# Analytics & Reporting

Gain insights into your support operations with comprehensive analytics and customizable reports.

**Analytics Dashboard Overview:**

{{IMAGE_PLACEHOLDER:analytics-dashboard.png|SafariDesk analytics dashboard with key metrics and charts|w-full max-w-5xl mx-auto rounded-lg shadow-lg}}

## Dashboard Overview

The main analytics dashboard provides real-time insights into your support metrics:

### Key Metrics
- **Total Tickets**: Current period ticket volume
- **Response Time**: Average first response time
- **Resolution Time**: Average time to resolution
- **Customer Satisfaction**: CSAT scores and trends
- **Agent Performance**: Individual and team statistics

### Dashboard Widgets
- **Ticket Volume Trends**: Visual trends over time
- **Priority Distribution**: Breakdown by priority levels
- **Status Pipeline**: Tickets in each workflow stage
- **Team Workload**: Current assignments per agent
- **SLA Performance**: On-time resolution rates

**Performance Metrics Visualization:**

{{IMAGE_PLACEHOLDER:performance-metrics.png|SafariDesk performance metrics with interactive charts|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

## Standard Reports

### Ticket Volume Report
Track ticket creation trends and patterns:

**Metrics Include:**
- Tickets created per day/week/month
- Breakdown by category and priority
- Peak volume times and patterns
- Year-over-year comparisons

**Use Cases:**
- Capacity planning
- Identifying busy periods
- Resource allocation
- Trend analysis

### Agent Performance Report
Evaluate individual and team performance:

**Metrics Include:**
- Tickets resolved per agent
- Average response times
- Customer satisfaction scores
- Workload distribution
- Quality metrics

**Use Cases:**
- Performance reviews
- Training needs identification
- Workload balancing
- Recognition programs

### SLA Compliance Report
Monitor service level agreement adherence:

**Metrics Include:**
- First response time compliance
- Resolution time compliance
- Escalation rates
- Breach analysis by category

**Use Cases:**
- Contract compliance monitoring
- Process improvement
- Customer expectations management
- SLA optimization

### Customer Satisfaction Report
Track customer experience metrics:

**Metrics Include:**
- CSAT scores by period
- Satisfaction by agent/team
- Comment sentiment analysis
- Improvement trends

**Use Cases:**
- Service quality monitoring
- Customer feedback analysis
- Agent coaching opportunities
- Process refinement

## Custom Reports

### Report Builder
Create reports tailored to your specific needs:

**Custom Report Builder Interface:**

{{IMAGE_PLACEHOLDER:report-builder.png|SafariDesk custom report builder with drag-and-drop interface|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

1. **Select Data Source**: Choose from available data sets
2. **Add Filters**: Apply date ranges, categories, agents
3. **Choose Metrics**: Select KPIs and measurements
4. **Configure Visualization**: Charts, tables, or mixed
5. **Schedule Delivery**: Automated email delivery

### Available Data Points
- **Ticket Data**: All ticket fields and metadata
- **User Data**: Agent and customer information
- **Time Data**: Response times, resolution times
- **Category Data**: Classifications and tags
- **Custom Fields**: Organization-specific data

### Filter Options
- **Date Ranges**: Custom periods, relative dates
- **User Filters**: Specific agents, teams, customers
- **Ticket Properties**: Status, priority, category
- **Performance Metrics**: Above/below thresholds

## Advanced Analytics

### Predictive Analytics
Leverage machine learning for insights:

**Ticket Volume Forecasting:**
- Predict future ticket volumes
- Identify seasonal patterns
- Plan resource requirements
- Optimize staffing levels

**Escalation Prediction:**
- Identify at-risk tickets
- Prevent SLA breaches
- Proactive customer communication
- Resource reallocation

**Customer Churn Risk:**
- Analyze satisfaction trends
- Identify unhappy customers
- Trigger retention workflows
- Improve service delivery

### Trend Analysis
Identify patterns and opportunities:

**Response Time Trends:**
- Track improvement over time
- Identify performance bottlenecks
- Compare team performance
- Seasonal adjustment needs

**Category Analysis:**
- Most common issue types
- Category-specific performance
- Training opportunities
- Process optimization areas

## Business Intelligence Integration

### Data Export
Export data for external analysis:

**Export Formats:**
- CSV for spreadsheet analysis
- JSON for system integration
- PDF for presentation reports
- Excel with formatting

**Automated Exports:**
- Scheduled data exports
- API-driven extractions
- Real-time data streaming
- Webhook-triggered exports

### Integration Options
Connect with popular BI tools:

**Supported Platforms:**
- **Tableau**: Direct connector available
- **Power BI**: Native integration
- **Looker**: Pre-built dashboards
- **Grafana**: Real-time monitoring

**Database Access:**
- Read-only database access
- Scheduled data replication
- API-based data retrieval
- Custom connector development

## Key Performance Indicators

### Response Time KPIs
- **First Response Time**: Time to initial response
- **Average Response Time**: Mean response across all interactions
- **Response Time SLA**: Percentage meeting targets
- **Response Time Trends**: Improvement over time

### Resolution KPIs
- **Average Resolution Time**: Mean time to closure
- **Resolution Rate**: Percentage of tickets resolved
- **First Contact Resolution**: Issues resolved in single interaction
- **Resolution SLA Compliance**: Meeting contractual obligations

### Quality KPIs
- **Customer Satisfaction**: CSAT survey results
- **Quality Score**: Internal quality assessments
- **Escalation Rate**: Percentage requiring escalation
- **Reopened Tickets**: Issues requiring rework

### Efficiency KPIs
- **Tickets per Agent**: Productivity measurements
- **Utilization Rate**: Agent capacity utilization
- **Cost per Ticket**: Economic efficiency
- **Automation Rate**: Percentage handled automatically

## Reporting Best Practices

### Report Design
1. **Clear Objectives**: Define what you want to measure
2. **Relevant Metrics**: Choose KPIs that drive action
3. **Visual Clarity**: Use appropriate chart types
4. **Context**: Provide comparisons and benchmarks

### Data Accuracy
1. **Data Validation**: Verify data quality regularly
2. **Consistent Definitions**: Standardize metric calculations
3. **Clean Data**: Remove duplicates and errors
4. **Regular Audits**: Periodic data quality checks

### Actionable Insights
1. **Trend Identification**: Look for patterns and changes
2. **Root Cause Analysis**: Dig deeper into problems
3. **Benchmarking**: Compare against industry standards
4. **Action Plans**: Create specific improvement initiatives

### Stakeholder Communication
1. **Executive Summaries**: High-level insights for leadership
2. **Operational Details**: Tactical information for managers
3. **Performance Feedback**: Individual metrics for agents
4. **Regular Cadence**: Consistent reporting schedule

## Real-time Monitoring

### Live Dashboards
Monitor operations in real-time:

- **Active Tickets**: Current open ticket count
- **Queue Status**: Tickets awaiting assignment
- **Agent Availability**: Online status and workload
- **SLA Alerts**: Tickets approaching deadlines

### Alert System
Automated notifications for critical events:

- **SLA Breaches**: Immediate notification of missed targets
- **High Priority Tickets**: Alerts for critical issues
- **System Performance**: Slow response time warnings
- **Volume Spikes**: Unusual ticket creation patterns

### Mobile Access
Access analytics on mobile devices:

- **Responsive Dashboards**: Mobile-optimized views
- **Push Notifications**: Critical alerts to mobile devices
- **Offline Access**: Cached data for connectivity issues
- **Quick Actions**: Respond to alerts directly from mobile`
  },

  'integrations': {
    title: 'Integrations',
    content: `# Integrations

Connect SafariDesk with your existing tools and workflows to create a seamless support ecosystem.

**Integrations Hub:**

{{IMAGE_PLACEHOLDER:integrations-hub.png|SafariDesk integrations hub showing available integrations|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

## Communication Platforms

### Slack Integration
Bring ticket updates directly into your team channels:

**Slack Integration Setup:**

{{IMAGE_PLACEHOLDER:slack-integration.png|SafariDesk Slack integration configuration interface|w-full max-w-3xl mx-auto rounded-lg shadow-lg}}

**Features:**
- Real-time ticket notifications
- Create tickets from Slack messages
- Update ticket status from Slack
- Agent assignment notifications
- SLA breach alerts

**Setup:**
1. Go to **Admin → Integrations → Slack**
2. Click **"Connect to Slack"**
3. Authorize SafariDesk in your Slack workspace
4. Configure notification channels
5. Set up trigger rules

**Commands:**
\`\`\`
/ticket create "Website down" - Create new ticket
/ticket #123 assign @john - Assign ticket to user
/ticket #123 status resolved - Update ticket status
/ticket search "login issue" - Search tickets
\`\`\`

### Microsoft Teams
Integrate with Microsoft Teams for enterprise workflows:

**Features:**
- Teams channel notifications
- Ticket creation from chat
- Adaptive card interactions
- Meeting integration for escalations
- Bot commands for ticket management

**Bot Commands:**
\`\`\`
@TicketPro create urgent "Server outage in production"
@TicketPro show #456
@TicketPro assign #456 to @sarah.wilson
\`\`\`

### Discord
Connect with Discord communities:

**Features:**
- Community support channels
- Automated ticket creation
- Role-based permissions
- Webhook notifications

## Development Tools

### GitHub Integration
Link tickets with code changes and issues:

**Features:**
- Auto-link commits to tickets
- Create tickets from GitHub issues
- Status sync between platforms
- Pull request notifications
- Release note generation

**Setup:**
1. Install TicketPro GitHub App
2. Configure repository access
3. Set up webhook endpoints
4. Map GitHub labels to ticket categories

**Commit Linking:**
\`\`\`bash
git commit -m "Fix login bug - resolves #TP-123"
\`\`\`

### Jira Integration
Synchronize with Jira for development workflows:

**Features:**
- Bi-directional ticket sync
- Status mapping between systems
- Comment synchronization
- Attachment sharing
- Custom field mapping

**Field Mapping:**
- TicketPro Priority → Jira Priority
- TicketPro Status → Jira Status
- TicketPro Category → Jira Issue Type
- Custom fields sync both ways

### GitLab Integration
Connect with GitLab repositories:

**Features:**
- Merge request linking
- Pipeline status updates
- Issue synchronization
- Deployment tracking

## CRM Systems

### Salesforce Integration
Sync customer data and interactions:

**Features:**
- Customer record synchronization
- Case management integration
- Activity timeline updates
- Opportunity impact tracking
- Service cloud integration

**Data Sync:**
- Contacts ↔ Customers
- Cases ↔ Tickets
- Activities ↔ Comments
- Assets ↔ Products

### HubSpot Integration
Connect marketing and support data:

**Features:**
- Contact synchronization
- Ticket lifecycle tracking
- Customer journey mapping
- Support impact on deals
- Automated follow-up workflows

### Pipedrive Integration
Link support interactions with sales:

**Features:**
- Deal impact tracking
- Customer health scoring
- Support interaction logging
- Renewal risk identification

## Monitoring Tools

### Datadog Integration
Monitor support metrics alongside system metrics:

**Features:**
- Support KPI dashboards
- SLA breach alerts
- Performance correlation
- Custom metric creation
- Incident response integration

**Metrics Tracked:**
- Response time averages
- Ticket volume trends
- Agent performance scores
- Customer satisfaction ratings

### New Relic Integration
Application performance correlation:

**Features:**
- Error tracking to tickets
- Performance issue alerts
- Customer impact analysis
- Deployment correlation

### PagerDuty Integration
Critical incident management:

**Features:**
- Automatic ticket creation for incidents
- Escalation path integration
- On-call schedule synchronization
- Status page updates

## Email Marketing

### Mailchimp Integration
Segment customers based on support interactions:

**Features:**
- Support-based customer segmentation
- Satisfaction score targeting
- Product usage correlation
- Automated follow-up campaigns

### SendGrid Integration
Transactional email management:

**Features:**
- Custom email templates
- Delivery tracking
- Bounce handling
- Multi-language support

## Business Intelligence

### Tableau Integration
Advanced analytics and visualization:

**Features:**
- Direct data connector
- Real-time dashboard updates
- Custom visualization templates
- Scheduled report delivery

**Available Data:**
- Ticket metrics and trends
- Agent performance data
- Customer satisfaction scores
- SLA compliance metrics

### Power BI Integration
Microsoft ecosystem analytics:

**Features:**
- Native Power BI connector
- Automated data refresh
- Custom dashboard templates
- Office 365 integration

## Custom Integrations

### Webhook Framework
Build custom integrations using webhooks:

**Event Types:**
- Ticket lifecycle events
- User management events
- System configuration changes
- Performance threshold alerts

**Example Webhook Handler:**
\`\`\`javascript
app.post('/ticketpro-webhook', (req, res) => {
  const { event, data } = req.body;
  
  switch (event) {
    case 'ticket.created':
      await createSlackAlert(data.ticket);
      await updateCRM(data.ticket);
      break;
    case 'sla.breached':
      await escalateToManager(data.ticket);
      break;
  }
  
  res.status(200).send('OK');
});
\`\`\`

### REST API
Full API access for custom applications:

**Capabilities:**
- Complete CRUD operations
- Real-time data access
- Bulk operations
- Advanced filtering

**Authentication:**
\`\`\`bash
curl -H "Authorization: Bearer YOUR_API_TOKEN" \\
     https://api.safaridesk.com/v1/tickets
\`\`\`

### SDK Libraries
Official SDKs for popular languages:

**SDK Integration Examples:**

{{IMAGE_PLACEHOLDER:sdk-integration.png|SafariDesk SDK code examples and integration guides|w-full max-w-4xl mx-auto rounded-lg shadow-lg}}

## SSO & Identity

### Active Directory
Enterprise user management:

**Features:**
- Single sign-on
- User provisioning
- Group synchronization
- Role mapping

### Google Workspace
Google ecosystem integration:

**Features:**
- Gmail integration
- Google Drive attachments
- Calendar integration
- SSO authentication

### Okta Integration
Identity management platform:

**Features:**
- Universal directory sync
- Multi-factor authentication
- Lifecycle management
- Advanced security policies

## Integration Management

### Setup Process
1. **Discovery**: Identify integration needs
2. **Planning**: Map data flows and processes
3. **Configuration**: Set up connections and mappings
4. **Testing**: Validate data sync and workflows
5. **Deployment**: Go live with monitoring
6. **Optimization**: Refine based on usage

### Best Practices
1. **Data Consistency**: Ensure data integrity across systems
2. **Error Handling**: Implement robust error recovery
3. **Rate Limiting**: Respect API limits and quotas
4. **Security**: Use secure authentication methods
5. **Monitoring**: Track integration health and performance

### Troubleshooting
Common integration issues and solutions:

**Authentication Failures:**
- Verify API tokens and credentials
- Check token expiration dates
- Validate permission scopes

**Data Sync Issues:**
- Review field mappings
- Check data format compatibility
- Verify network connectivity

**Performance Problems:**
- Monitor API rate limits
- Optimize data transfer schedules
- Implement caching strategies`
  }
};

export function DocumentationContent({ pageId }: DocumentationContentProps) {
  const page = documentationPages[pageId as keyof typeof documentationPages];
  
  if (!page) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Page not found. Please select a valid documentation page from the sidebar.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  // Convert markdown-like content to JSX
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let currentElement: string[] = [];
    let inCodeBlock = false;
    let codeLanguage = '';

    const flushCurrentElement = () => {
      if (currentElement.length > 0) {
        const text = currentElement.join('\n').trim();
        if (text) {
          elements.push(
            <p key={elements.length} className="mb-4 leading-relaxed">
              {text}
            </p>
          );
        }
        currentElement = [];
      }
    };

    lines.forEach((line, index) => {
      // Code blocks
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          // End code block
          elements.push(
            <Card key={elements.length} className="mb-4 p-0 overflow-hidden">
              <div className="bg-muted p-3 border-b flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  <span className="text-sm text-muted-foreground">
                    {codeLanguage || 'Code'}
                  </span>
                </div>
                <Button variant="ghost" size="sm">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <pre className="p-4 overflow-x-auto text-sm">
                <code>{currentElement.join('\n')}</code>
              </pre>
            </Card>
          );
          currentElement = [];
          inCodeBlock = false;
          codeLanguage = '';
        } else {
          // Start code block
          flushCurrentElement();
          inCodeBlock = true;
          codeLanguage = line.substring(3).trim();
        }
        return;
      }

      if (inCodeBlock) {
        currentElement.push(line);
        return;
      }

      // Headers
      if (line.startsWith('# ')) {
        flushCurrentElement();
        const title = line.substring(2).trim();
        const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        elements.push(
          <h1 key={elements.length} id={id} className="mb-6 scroll-mt-16">
            {title}
          </h1>
        );
      } else if (line.startsWith('## ')) {
        flushCurrentElement();
        const title = line.substring(3).trim();
        const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        elements.push(
          <h2 key={elements.length} id={id} className="mb-4 mt-8 scroll-mt-16">
            {title}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        flushCurrentElement();
        const title = line.substring(4).trim();
        const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        elements.push(
          <h3 key={elements.length} id={id} className="mb-3 mt-6 scroll-mt-16">
            {title}
          </h3>
        );
      } 
      // Lists
      else if (line.startsWith('- ') || line.startsWith('* ')) {
        flushCurrentElement();
        // Collect all list items
        const listItems = [line.substring(2).trim()];
        let nextIndex = index + 1;
        while (nextIndex < lines.length && (lines[nextIndex].startsWith('- ') || lines[nextIndex].startsWith('* '))) {
          listItems.push(lines[nextIndex].substring(2).trim());
          nextIndex++;
        }
        elements.push(
          <ul key={elements.length} className="mb-4 ml-6 list-disc space-y-1">
            {listItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
        // Skip the processed lines
        for (let i = index + 1; i < nextIndex; i++) {
          lines[i] = '';
        }
      }
      // Numbered lists
      else if (/^\d+\.\s/.test(line)) {
        flushCurrentElement();
        const listItems = [line.replace(/^\d+\.\s/, '').trim()];
        let nextIndex = index + 1;
        while (nextIndex < lines.length && /^\d+\.\s/.test(lines[nextIndex])) {
          listItems.push(lines[nextIndex].replace(/^\d+\.\s/, '').trim());
          nextIndex++;
        }
        elements.push(
          <ol key={elements.length} className="mb-4 ml-6 list-decimal space-y-1">
            {listItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        );
        // Skip the processed lines
        for (let i = index + 1; i < nextIndex; i++) {
          lines[i] = '';
        }
      }
      // Inline code
      else if (line.includes('`') && !line.startsWith('```')) {
        flushCurrentElement();
        const parts = line.split('`');
        const processedParts = parts.map((part, i) => 
          i % 2 === 1 ? <code key={i} className="bg-muted px-1 py-0.5 rounded text-sm">{part}</code> : part
        );
        elements.push(
          <p key={elements.length} className="mb-4 leading-relaxed">
            {processedParts}
          </p>
        );
      }
      // Empty lines
      else if (line.trim() === '') {
        flushCurrentElement();
      }
      // Image placeholders
      else if (line.startsWith('{{IMAGE_PLACEHOLDER:')) {
        flushCurrentElement();
        const match = line.match(/{{IMAGE_PLACEHOLDER:([^|]+)\|([^|]+)\|([^}]+)}}/);
        if (match) {
          const [, filename, altText, className] = match;
          elements.push(
            <div key={elements.length} className="mb-6">
              <img
                src={`/images/${filename}`}
                alt={altText}
                className={className}
              />
              <p className="text-sm text-muted-foreground mt-2 text-center italic">
                {altText}
              </p>
            </div>
          );
        }
      }
      // Regular paragraphs
      else {
        currentElement.push(line);
      }
    });

    flushCurrentElement();
    return elements;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">Documentation</Badge>
        </div>
        <h1 className="mb-2">{page.title}</h1>
      </div>
      
      <div className="prose prose-neutral max-w-none">
        {renderContent(page.content)}
      </div>

      <div className="mt-12 pt-8 border-t">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Was this page helpful?
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <ExternalLink className="w-4 h-4 mr-2" />
              Edit on GitHub
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}