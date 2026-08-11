# Security Policy

## Supported version

Security fixes are applied to the latest code on the default branch and the current production deployment. Older commits and archived deployments are not supported.

## Reporting a vulnerability

Please do not open a public issue for a suspected vulnerability.

Use a private GitHub security advisory for this repository when available. If that route is unavailable, email `info@coefficientindia.com` with the subject `Security report: coefficientindia.com`.

Include:

- the affected URL, file, or dependency;
- clear reproduction steps;
- the expected and observed behavior;
- the likely impact; and
- any suggested mitigation.

Do not include credentials, personal data, or unrelated private information in the report. Allow reasonable time for validation and remediation before public disclosure.

## Scope

This repository contains a static company website. It intentionally has no backend, database, authentication, account system, payment processing, form submission endpoint, or customer-data storage. Email links hand off to the visitor's configured mail client and are outside this application's runtime.
