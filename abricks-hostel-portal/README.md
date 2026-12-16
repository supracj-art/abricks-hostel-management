# Abricks College Hostel Management Portal — starter preview

This is a responsive front-end prototype styled to match the supplied Abricks College gold/forest-green identity and staff dashboard reference.

## Run it

Open `index.html` in a modern browser, or serve this folder with any static web host. No build step is required. Excel export uses SheetJS from a CDN, so the browser needs internet access for the export library.

## Important: prototype, not production

This preview uses browser `localStorage` for sample application records and a browser-local demo admin setup. It does **not** provide secure authentication, a server database, private file uploads, real email delivery, server-side audit logs, or cross-device synchronisation. File input metadata is captured but file contents are not uploaded or retained. Do not use real student personal information or rely on this for operational approvals.

On first demo admin sign-in, use `durghaa@sdckl.edu.my` and choose a temporary demo password. This is only local browser simulation and is not a secure admin account. Clear the browser's local site data to reset the demo. Never reuse a password previously shared in chat.

## Production work still required

Before live use, connect a backend such as Supabase (Auth, Postgres and private Storage) and deploy server-side functions for:

- verified college-email student authentication and short-lived one-time application sessions;
- secure admin roles and server-side authorisation (never trust client-side role checks);
- private attachment upload/download with file size/type validation and row-level security;
- database persistence, approval history and audit trail;
- transactional email provider configuration for submission and status-change messages;
- secure, random, expiring email tracking tokens that reveal only the relevant student's status;
- server-generated `.xlsx` export covering applications, each service, maintenance reports, approval history, students, inspections and notifications.

The email provider must be configured with server-side secrets. A free-tier provider may impose sending limits and may require domain verification. Netlify hosting and Supabase free tiers also have quotas and policies that can change. Confirm current limits before operational rollout.

## SOP rules represented in the prototype

- Curfew: 11:00 PM remains the standard handbook curfew. Employment alone is not an exemption; every return is still logged at the Guard House. The separate recurring working-student arrangement in the supplied SOP is proposed and requires management approval.
- Check-out: minimum one academic semester, two months' notice, inspection two weeks before check-out, three-day appeal period for disputed charges, vacate by 6:00 PM. No automatic refund/waiver is promised and no universal fixed cleaning charge is assumed.
- Room change: student must not move before written approval and Warden consent. Proposed lead times are not represented as handbook requirements.
- Temporary leave: does not terminate accommodation or stop rent; the handbook does not prescribe a fixed advance-notice period or dedicated workflow. The proposed process is subject to management approval.

## Logo

The supplied logo is included at `assets/abricks-logo.webp`.
