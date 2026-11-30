# Service Cards: Security, Identity and Compliance

What each service does. Say your answer out loud, then flip the card.

19 cards.

<div class="fc-reversible"></div>

### 1. IAM

<details>
<summary>Answer</summary>

**What it is:** Controls who can use AWS and what they're allowed to do, through users, roles and policies.

**Use it when:** You need to grant least-privilege access to people or software.

**Exam clues:** roles, policies, temporary credentials

**Don't confuse it with:** IAM Identity Center: workforce single sign-on across accounts.

</details>

---

### 2. AWS IAM Identity Center

<details>
<summary>Answer</summary>

**What it is:** One sign-in for your workforce across multiple AWS accounts and applications.

**Use it when:** Employees need single sign-on, possibly using a company identity provider.

**Exam clues:** SSO, permission sets

**Don't confuse it with:** Cognito: sign-in for your app's customers.

</details>

---

### 3. Amazon Cognito

<details>
<summary>Answer</summary>

**What it is:** Sign-up and sign-in for app users, and optionally temporary AWS credentials.

**Use it when:** A web or mobile app needs customer identities.

**Exam clues:** user pools, identity pools

**Don't confuse it with:** IAM Identity Center: employees.

</details>

---

### 4. AWS Directory Service

<details>
<summary>Answer</summary>

**What it is:** Managed options for using Microsoft Active Directory with AWS.

**Use it when:** Windows or directory-aware workloads need Active Directory.

**Exam clues:** Managed Microsoft AD, AD Connector, trusts

**Don't confuse it with:** Cognito: app customer sign-in.

</details>

---

### 5. AWS KMS

<details>
<summary>Answer</summary>

**What it is:** Creates and controls encryption keys used by many AWS services.

**Use it when:** You need managed keys with access rules and usage logs.

**Exam clues:** key policy, envelope encryption

**Don't confuse it with:** CloudHSM: dedicated hardware under more of your control.

</details>

---

### 6. AWS CloudHSM

<details>
<summary>Answer</summary>

**What it is:** Dedicated, single-tenant hardware security modules in your VPC.

**Use it when:** You need to control your own key hardware or use standard HSM interfaces.

**Exam clues:** single-tenant, HSM

**Don't confuse it with:** KMS: easier managed key service.

</details>

---

### 7. AWS Certificate Manager (ACM)

<details>
<summary>Answer</summary>

**What it is:** Provides and manages TLS certificates used to secure connections.

**Use it when:** A supported AWS service needs an HTTPS certificate with managed renewal.

**Exam clues:** TLS certificates, auto-renewal

**Don't confuse it with:** KMS manages encryption keys, not website certificates.

</details>

---

### 8. AWS Secrets Manager

<details>
<summary>Answer</summary>

**What it is:** Stores secrets such as passwords and can rotate them.

**Use it when:** An app needs credentials without putting them in code, especially with rotation.

**Exam clues:** rotation, database credentials

**Don't confuse it with:** Parameter Store: configuration and secrets without built-in rotation.

</details>

---

### 9. AWS WAF

<details>
<summary>Answer</summary>

**What it is:** A web application firewall that filters HTTP requests using rules.

**Use it when:** You need to block attacks such as SQL injection, or limit request rates.

**Exam clues:** web ACL, layer 7, IP sets

**Don't confuse it with:** Network Firewall: filters traffic in your VPC network.

</details>

---

### 10. AWS Shield

<details>
<summary>Answer</summary>

**What it is:** Protection against distributed denial-of-service (DDoS) attacks.

**Use it when:** You need DDoS protection; the paid level adds more help and protections.

**Exam clues:** DDoS, Standard and Advanced

**Don't confuse it with:** WAF: rules for web requests.

</details>

---

### 11. AWS Network Firewall

<details>
<summary>Answer</summary>

**What it is:** A managed firewall that inspects and filters VPC network traffic.

**Use it when:** You need stateful rules, intrusion prevention or domain filtering for a VPC.

**Exam clues:** VPC traffic inspection

**Don't confuse it with:** Security groups: allow rules attached to resources.

</details>

---

### 12. AWS Firewall Manager

<details>
<summary>Answer</summary>

**What it is:** Centrally applies firewall and related security rules across accounts.

**Use it when:** An organization needs the same protections everywhere.

**Exam clues:** organization-wide WAF rules

**Don't confuse it with:** WAF enforces rules; this manages them across accounts.

</details>

---

### 13. Amazon GuardDuty

<details>
<summary>Answer</summary>

**What it is:** Detects threats by analyzing activity and other security data.

**Use it when:** You want to find suspicious behavior, such as stolen credentials or crypto-mining.

**Exam clues:** threat detection, findings

**Don't confuse it with:** Inspector: finds software weaknesses.

</details>

---

### 14. Amazon Inspector

<details>
<summary>Answer</summary>

**What it is:** Scans supported workloads for known software vulnerabilities and unintended network exposure.

**Use it when:** You need continuous vulnerability findings for servers, container images or functions.

**Exam clues:** CVEs, vulnerability scanning

**Don't confuse it with:** GuardDuty: detects suspicious activity.

</details>

---

### 15. Amazon Macie

<details>
<summary>Answer</summary>

**What it is:** Finds sensitive data, such as personal information, in S3.

**Use it when:** You need to discover and classify sensitive files.

**Exam clues:** PII, S3 data discovery

**Don't confuse it with:** GuardDuty: threats; Macie: sensitive data.

</details>

---

### 16. Amazon Detective

<details>
<summary>Answer</summary>

**What it is:** Helps investigate security findings by showing related activity over time.

**Use it when:** You've found a problem and need to trace its cause and reach.

**Exam clues:** investigation, root cause

**Don't confuse it with:** GuardDuty raises findings; this helps investigate them.

</details>

---

### 17. AWS Security Hub

<details>
<summary>Answer</summary>

**What it is:** Brings security findings together and helps assess security posture.

**Use it when:** You need a central view across security tools and accounts.

**Exam clues:** aggregate findings, security checks

**Don't confuse it with:** Detective: deeper investigation of a finding.

ℹ️ AWS documentation for the posture checks now says **Security Hub CSPM**. Exam material may say **Security Hub**.

</details>

---

### 18. AWS Artifact

<details>
<summary>Answer</summary>

**What it is:** On-demand downloads of AWS's security and compliance reports, plus agreements.

**Use it when:** An auditor needs evidence about AWS's own compliance.

**Exam clues:** SOC, PCI, ISO reports

**Don't confuse it with:** Config: records and checks your resource settings.

</details>

---

### 19. AWS Resource Access Manager (AWS RAM)

<details>
<summary>Answer</summary>

**What it is:** Shares supported resources with other accounts instead of duplicating them.

**Use it when:** Several accounts need the same subnet, network hub or other supported resource.

**Exam clues:** resource sharing, shared subnets

**Don't confuse it with:** IAM roles let identities act in another account.

</details>
