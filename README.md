SafeBank Admin Portal – Access Control Proof of Concept

This repository demonstrates a Broken Access Control scenario in a controlled cybersecurity lab.
It illustrates how header-based trust can allow unauthorized access to admin-level resources.

Target

Component	URL
Main Web App	http://147.93.72.212:8085
Admin API	http://147.93.72.212:3003/api/admin/flag

Conducted in a lab environment with full authorization.

Summary

Frontend: React app (main.tsx → App.tsx → AdminFlag.tsx)
Backend relied on User-Agent, Referer, and custom headers for access decisions

No proper session, token, or authentication validation

Vulnerabilities:

Issue	Severity
Broken Access Control	High
Header Manipulation	High

Exploit Overview

API rejects direct calls without correct headers (403 Forbidden)
Sending dashboard-like headers allows the request
Server returns admin flag (200 OK)

Example headers:

User-Agent: Mozilla/5.0
Referer: http://147.93.72.212:8085/admin/flag
Origin: http://147.93.72.212:8085
user: tomicyb

Running the PoC

Node.js v18+ required

Run in terminal:

node index.js


Flag will print if the script is configured correctly.

Lessons
Never trust client-controlled headers for access control
All authorization must be enforced server-side
Lab exercises like this teach safe penetration testing concepts

Disclaimer
Educational purpose only. Do not use on live systems without permission.
