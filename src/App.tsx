import React, { useState } from "react";
import { DocsSidebar } from "./components/docs-sidebar";
import { DocumentationContent } from "./components/documentation-content";
import { TableOfContents } from "./components/table-of-contents";
import { SearchComponent } from "./components/search";
import { Button } from "./components/ui/button";
import { Moon, Sun, Menu, X } from "lucide-react";

export default function App() {
  const [currentPage, setCurrentPage] = useState("getting-started");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark", !isDarkMode);
  };

  const handleNavigate = (pageId: string) => {
    setCurrentPage(pageId);
    setIsSidebarOpen(false);
  };

  const getCurrentPageContent = () => {
    const documentationPages = {
      "getting-started": `# Getting Started

## What is SafariDesk?

### Key Features

## Quick Setup

### 1. Account Creation
### 2. Team Setup
### 3. Configuration

## Next Steps`,
      "creating-tickets": `# Creating Tickets

## Creating a New Ticket

### Via Web Interface
### Via Email
### Via API

## Ticket Fields

### Required Fields
### Optional Fields

## Best Practices

### Writing Effective Tickets
### Examples

## Ticket Lifecycle

### 1. New
### 2. Assigned  
### 3. In Progress
### 4. Pending
### 5. Resolved
### 6. Closed`,
      "ticket-workflows": `# Ticket Workflows

## Understanding Workflows

### Default Workflow

## Custom Workflows

### Workflow Components
### Workflow Rules

## Creating Workflows

### Step 1: Define States
### Step 2: Configure Transitions
### Step 3: Set Rules

## Workflow Examples

### IT Support Workflow
### Customer Success Workflow
### Bug Tracking Workflow

## Advanced Features

### Conditional Logic
### Workflow Templates
### Integration Actions`,
      "user-management": `# User Management

## User Types

### Agents
### Customers
### Administrators

## Adding Users

### Individual Users
### Bulk Import
### SSO Integration

## Roles and Permissions

### Default Roles
### Custom Roles
### Permission Categories

## Groups and Departments

### Organizing Teams
### Group Management

## Security Features

### Password Policies
### Two-Factor Authentication
### Session Management
### Audit Logging

## Best Practices

### User Provisioning
### Role Design`,
      "api-reference": `# API Reference

## Authentication

### Getting Your API Token
### Using API Tokens

## Base URL

## Rate Limiting

## Tickets

### List Tickets
### Create Ticket
### Update Ticket
### Get Ticket

## Comments

### Add Comment
### List Comments

## Users

### List Users
### Create User

## Webhooks

### Create Webhook
### Webhook Events

## Error Handling

### HTTP Status Codes
### Error Response Format

## SDK Libraries

### JavaScript Example`,
      webhooks: `# Webhooks

## What are Webhooks?

## Setting Up Webhooks

### Creating a Webhook
### Webhook Configuration

## Available Events

### Ticket Events
### Comment Events
### User Events
### System Events

## Webhook Payload

### Standard Format
### Ticket Created Example
### Comment Added Example

## Implementing Webhook Endpoints

### Basic Endpoint (Node.js/Express)
### Webhook Security

## Common Integration Patterns

### Slack Notifications
### CRM Synchronization

## Testing Webhooks

### Webhook Testing Tool
### Local Testing with ngrok

## Webhook Retry Logic

### Automatic Retries
### Manual Retry

## Best Practices

### Endpoint Implementation
### Security
### Monitoring`,
      analytics: `# Analytics & Reporting

## Dashboard Overview

### Key Metrics
### Dashboard Widgets

## Standard Reports

### Ticket Volume Report
### Agent Performance Report
### SLA Compliance Report
### Customer Satisfaction Report

## Custom Reports

### Report Builder
### Available Data Points
### Filter Options

## Advanced Analytics

### Predictive Analytics
### Trend Analysis

## Business Intelligence Integration

### Data Export
### Integration Options

## Key Performance Indicators

### Response Time KPIs
### Resolution KPIs
### Quality KPIs
### Efficiency KPIs

## Reporting Best Practices

### Report Design
### Data Accuracy
### Actionable Insights
### Stakeholder Communication

## Real-time Monitoring

### Live Dashboards
### Alert System
### Mobile Access`,
      integrations: `# Integrations

## Communication Platforms

### Slack Integration
### Microsoft Teams
### Discord

## Development Tools

### GitHub Integration
### Jira Integration
### GitLab Integration

## CRM Systems

### Salesforce Integration
### HubSpot Integration
### Pipedrive Integration

## Monitoring Tools

### Datadog Integration
### New Relic Integration
### PagerDuty Integration

## Email Marketing

### Mailchimp Integration
### SendGrid Integration

## Business Intelligence

### Tableau Integration
### Power BI Integration

## Custom Integrations

### Webhook Framework
### REST API
### SDK Libraries

## SSO & Identity

### Active Directory
### Google Workspace
### Okta Integration

## Integration Management

### Setup Process
### Best Practices
### Troubleshooting`,
    };

    return (
      documentationPages[currentPage as keyof typeof documentationPages] || ""
    );
  };

  return (
    <div className={`min-h-screen bg-background ${isDarkMode ? "dark" : ""}`}>
      <div className="lg:hidden border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden"
            >
              <Menu className="w-4 h-4" />
            </Button>
            <h1 className="font-medium">SafariDesk Docs</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <SearchComponent onNavigate={handleNavigate} />
            </div>
            <Button variant="ghost" size="sm" onClick={toggleDarkMode}>
              {isDarkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
        <div className="px-4 pb-4 sm:hidden">
          <SearchComponent onNavigate={handleNavigate} />
        </div>
      </div>

      <div className="flex min-h-screen">
        {isSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
            <div className="fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border">
              <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
                <h2 className="font-medium text-sidebar-foreground">
                  Navigation
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsSidebarOpen(false)}
                  className="text-sidebar-foreground"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <DocsSidebar
                currentPage={currentPage}
                onNavigate={handleNavigate}
              />
            </div>
          </div>
        )}

        <div className="hidden lg:block fixed left-0 top-0 h-screen w-64 z-40">
          <DocsSidebar currentPage={currentPage} onNavigate={handleNavigate} />
        </div>

        <div className="flex-1 flex min-h-screen lg:ml-64">
          <main className="flex-1 min-w-0">
            <div className="hidden lg:flex items-center justify-between p-6 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-30">
              <div className="flex-1">
                <SearchComponent onNavigate={handleNavigate} />
              </div>
              <Button variant="ghost" size="sm" onClick={toggleDarkMode}>
                {isDarkMode ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </Button>
            </div>

            <div className="p-6 lg:p-8">
              <DocumentationContent pageId={currentPage} />
            </div>
          </main>

          <aside className="hidden xl:block w-64 shrink-0 p-6">
            <div className="sticky top-24">
              <TableOfContents content={getCurrentPageContent()} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
