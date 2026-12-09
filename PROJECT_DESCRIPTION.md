# Gordon College Inventory and Property Management System

## Project Overview

The Gordon College Inventory and Property Management System is a web-based application for organizing school inventory, monitoring item availability, managing restocking priorities, and recording personnel borrowing activity. It gives administrators a central place to manage items and user access, while personnel can browse inventory and submit item borrowing requests.

The system is designed to make stock status easier to understand, keep a record of inventory changes, and ensure that item borrowing is reviewed before stock is deducted.

## Users and Access

### Administrator

The administrator manages inventory records and categories, reviews personnel accounts, configures reorder levels and priority levels, monitors restock alerts, and handles borrowing requests. The administrator can approve or decline requests. Approving a request deducts the requested quantity and records the borrower and transaction details.

### Personnel / Beneficiary

Personnel can view inventory, browse by category, search and sort items, and submit a request for a chosen quantity. A request remains pending until the administrator approves or declines it. Stock is not deducted when the request is submitted.

## Main Features

- **Inventory dashboard:** Shows total, in-stock, low-stock, and unavailable item counts. Inventory can be searched, filtered by category or stock status, and edited from the dashboard.
- **Item and category management:** Administrators can create, edit, and remove inventory records, assign categories, and maintain item quantities.
- **Reorder alerts:** Each item can have a reorder threshold and a priority from Level 1 to Level 3. Level 1 items receive the highest restock attention. Alert counts are shown in the administrator sidebar, and the Restock Alerts page groups items by availability and priority.
- **Stock change calendar:** The dashboard calendar shows inventory activity by date. Daily details include the item, the person associated with the change, the time, and the resulting quantity. The daily activity list is scrollable for busy days.
- **Borrow request and approval flow:** Personnel select an item, enter the quantity, and submit a request. Administrators can see the requester, item, quantity, request time, and status on the Item Borrow Request page. Approval updates stock and creates a borrowing transaction; declining a request does not change stock.
- **Account review and access limits:** New personnel profiles remain pending until an administrator approves them. The user management page supports account review and access management.
- **School email registration:** Registration accepts the nine-digit school ID email format `schoolID@gordoncollege.edu.ph`. Applicants must verify access to that email before their pending profile is submitted for administrator review. Unverified accounts cannot access inventory or submit requests.
- **Shared interface:** Administrator pages use a consistent sidebar and branding, including links and live counts for restock alerts and pending borrow requests. Personnel pages use the same visual theme.

## Technology

The application uses HTML, CSS, Bootstrap, and JavaScript modules for its browser interface. Firebase Authentication handles sign-in and email verification. Cloud Firestore stores user profiles, inventory items, borrow requests, and transaction records. Firestore Security Rules enforce access by account role and verified school email. Firebase Hosting serves the website.

## Reporting Scope and Next Revision

The current dashboard provides a calendar-based **daily** stock activity report. Weekly, monthly, and yearly report summaries have been requested as a further revision and are not currently shown in the dashboard implementation.

Email verification confirms that an applicant can access the submitted Gordon College mailbox. The system does not currently compare a school ID against an official student or personnel roster. Confirming enrollment or employment independently would require an approved school directory, roster, or identity service.

## Deployment Note

The local project includes Firestore rules and Hosting configuration. The latest registration, security-rule, and interface changes must be deployed to the configured Firebase project before they affect the hosted application.
