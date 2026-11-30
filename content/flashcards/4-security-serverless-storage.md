# SAA-C03 Services 4/4: Security, Serverless & Storage

Pick the right service for each scenario.

28 cards. Click **Answer** to reveal each one.

### 1. Auditors want AWS's SOC 2 and PCI DSS compliance reports.

- **A.** AWS Audit Manager
- **B.** AWS Artifact
- **C.** AWS Security Hub
- **D.** AWS Config

<details>
<summary>Answer</summary>

**B. AWS Artifact**

Artifact is a self-service portal for AWS compliance reports and agreements (such as the BAA).

</details>

---

### 2. Free public TLS certificates that renew automatically, for an ALB, CloudFront or API Gateway.

- **A.** AWS Certificate Manager
- **B.** AWS CloudHSM
- **C.** AWS KMS
- **D.** AWS Private CA only

<details>
<summary>Answer</summary>

**A. AWS Certificate Manager**

ACM certificates must be in the same Region as the resource, except CloudFront, which needs us-east-1. Third-party certificates can be imported into ACM or the IAM certificate store, but ACM won't renew imported ones.

</details>

---

### 3. Regulations require a single-tenant FIPS Level 3 HSM where only you control the keys.

- **A.** KMS with AWS-managed keys
- **B.** AWS CloudHSM
- **C.** Secrets Manager
- **D.** S3 SSE-S3

<details>
<summary>Answer</summary>

**B. AWS CloudHSM**

CloudHSM is dedicated hardware where you manage users and keys. **Single-tenant** is the deciding clue: AWS says KMS HSMs are also FIPS 140-3 Level 3 validated (except in the China Regions), though older material calls KMS Level 2. It can also back a KMS custom key store.

</details>

---

### 4. Users of a mobile app need temporary AWS credentials so they can upload directly to their own S3 prefix.

- **A.** Cognito user pool
- **B.** Cognito identity pool
- **C.** An IAM user per app user
- **D.** API Gateway API keys

<details>
<summary>Answer</summary>

**B. Cognito identity pool**

User pools handle sign-up and sign-in (including Google and Facebook) and issue JWTs. Identity pools trade those tokens for temporary IAM credentials.

</details>

---

### 5. Investigate the root cause of a GuardDuty finding by visualizing related activity over time.

- **A.** Amazon Detective
- **B.** AWS Security Hub
- **C.** Amazon Inspector
- **D.** AWS CloudTrail Lake

<details>
<summary>Answer</summary>

**A. Amazon Detective**

GuardDuty detects the threat, Detective investigates it, and Security Hub aggregates all the findings.

</details>

---

### 6. Let AWS apps authenticate against your existing on-premises AD without storing directory data in the cloud.

- **A.** AWS Managed Microsoft AD
- **B.** AD Connector
- **C.** Simple AD
- **D.** Cognito

<details>
<summary>Answer</summary>

**B. AD Connector**

AD Connector is a proxy to the on-premises AD and caches nothing. Managed Microsoft AD is a real AD in AWS and can have a trust with the on-premises one. Simple AD is a basic Samba-based directory. WorkSpaces works with all three.

⚠️ Simple AD has been closed to new customers since 30 Jul 2026.

</details>

---

### 7. Centrally enforce WAF rules, Shield Advanced and security-group policies across every account in an Organization.

- **A.** AWS Firewall Manager
- **B.** AWS Network Firewall
- **C.** SCPs
- **D.** Security Hub

<details>
<summary>Answer</summary>

**A. AWS Firewall Manager**

Firewall Manager manages policies across accounts and needs Organizations. Network Firewall is the actual firewall inside a VPC.

</details>

---

### 8. Detect crypto-mining, compromised credentials and unusual API calls without installing any agents.

- **A.** Amazon Inspector
- **B.** Amazon GuardDuty
- **C.** Amazon Macie
- **D.** AWS Shield

<details>
<summary>Answer</summary>

**B. Amazon GuardDuty**

GuardDuty uses ML on CloudTrail, VPC Flow Logs and DNS logs, plus S3, EKS and RDS protection plans.

</details>

---

### 9. Workforce single sign-on to many AWS accounts and SAML business apps, with permission sets.

- **A.** IAM users in each account
- **B.** AWS IAM Identity Center
- **C.** Cognito user pools
- **D.** AWS Directory Service

<details>
<summary>Answer</summary>

**B. AWS IAM Identity Center**

Identity Center (formerly AWS SSO) connects to Okta, Entra ID or AD. Cognito is for your app's customers, not your workforce.

</details>

---

### 10. Continuously scan EC2 instances, ECR images and Lambda functions for CVEs and network exposure.

- **A.** Amazon GuardDuty
- **B.** Amazon Inspector
- **C.** AWS Config
- **D.** Amazon Detective

<details>
<summary>Answer</summary>

**B. Amazon Inspector**

Inspector does vulnerability management. It uses the SSM agent on EC2.

</details>

---

### 11. Encryption keys where you control the key policy, rotate yearly automatically, and see every use logged in CloudTrail.

- **A.** SSE-S3
- **B.** KMS customer managed key
- **C.** AWS managed key (aws/s3)
- **D.** SSE-C

<details>
<summary>Answer</summary>

**B. KMS customer managed key**

With a customer managed key you control the key policy, grants and rotation, and you can disable it. KMS keys belong to one Region (multi-Region keys exist), and KMS uses envelope encryption for data over 4 KB.

</details>

---

### 12. Find and classify credit card numbers and PII in S3 buckets.

- **A.** Amazon Macie
- **B.** Amazon Inspector
- **C.** Amazon GuardDuty
- **D.** Amazon Comprehend

<details>
<summary>Answer</summary>

**A. Amazon Macie**

Macie finds sensitive data in S3, and only in S3.

</details>

---

### 13. Inspect and filter all traffic in and out of a VPC with stateful rules, IPS and domain allowlists.

- **A.** Security groups
- **B.** AWS Network Firewall
- **C.** AWS WAF
- **D.** NLB Traffic Mirroring

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**B. AWS Network Firewall**

Network Firewall works at the VPC level. You place it in its own subnet and update route tables to send traffic through it.

</details>

---

### 14. Share VPC subnets, Transit Gateways or Route 53 Resolver rules with other accounts in an Organization.

- **A.** VPC peering
- **B.** AWS Resource Access Manager
- **C.** AWS Service Catalog
- **D.** IAM cross-account roles

<details>
<summary>Answer</summary>

**B. AWS Resource Access Manager**

RAM shares resources so you don't have to duplicate them. Shared VPC subnets are a common exam scenario.

</details>

---

### 15. Store database credentials and rotate them automatically every 30 days.

- **A.** SSM Parameter Store SecureString
- **B.** AWS Secrets Manager
- **C.** KMS
- **D.** Lambda environment variables

<details>
<summary>Answer</summary>

**B. AWS Secrets Manager**

Secrets Manager has native rotation, including for RDS, and can replicate secrets across Regions.

</details>

---

### 16. One dashboard that pulls together findings from GuardDuty, Inspector and Macie and runs CIS and AWS best-practice checks across accounts.

- **A.** AWS Security Hub
- **B.** Amazon Detective
- **C.** AWS Config
- **D.** AWS Firewall Manager

<details>
<summary>Answer</summary>

**A. AWS Security Hub**

Security Hub does security posture management and aggregates findings. It uses Config under the hood.

</details>

---

### 17. DDoS protection with a 24/7 response team and cost protection for scaling during an attack.

- **A.** Shield Standard
- **B.** Shield Advanced
- **C.** AWS WAF
- **D.** GuardDuty

<details>
<summary>Answer</summary>

**B. Shield Advanced**

Shield Standard is free and automatic for layer 3/4. Shield Advanced is paid and adds the response team, cost protection and layer-7 help through WAF.

</details>

---

### 18. Block SQL injection, XSS and a high request rate from single IPs. Which resource can WAF NOT be attached to?

- **A.** CloudFront
- **B.** Application Load Balancer
- **C.** Network Load Balancer
- **D.** API Gateway

<details>
<summary>Answer</summary>

**C. Network Load Balancer**

WAF works at layer 7 and attaches to CloudFront, ALB, API Gateway, AppSync and Cognito. It doesn't attach to an NLB. It supports rate-based, geo-match and managed rules.

</details>

---

### 19. Developers may create IAM roles, but those roles must never get more than a fixed set of permissions.

- **A.** An SCP on the developers
- **B.** IAM permissions boundary
- **C.** Inline policy
- **D.** A resource-based policy

<details>
<summary>Answer</summary>

**B. IAM permissions boundary**

A permissions boundary caps a user's or role's maximum permissions. Policy evaluation: an explicit deny always wins, then an explicit allow is needed, and the default is deny. Use roles for services and cross-account access.

</details>

---

### 20. Run containers on ECS or EKS without provisioning, patching or scaling EC2 instances.

- **A.** AWS Fargate
- **B.** AWS Lambda
- **C.** Elastic Beanstalk
- **D.** AWS Batch

<details>
<summary>Answer</summary>

**A. AWS Fargate**

Fargate is serverless compute for containers, billed per vCPU and GB-second. Choose it when the question says least overhead for containers.

</details>

---

### 21. A latency-sensitive Lambda API suffers from cold starts. What's the fix?

- **A.** Reserved concurrency
- **B.** Provisioned concurrency
- **C.** More memory only
- **D.** A longer timeout

<details>
<summary>Answer</summary>

**B. Provisioned concurrency**

Provisioned concurrency keeps environments pre-warmed. Reserved concurrency sets aside (and caps) capacity. Lambda limits: 15 minutes and 10 GB of memory. Function URLs give you a simple HTTPS endpoint.

ℹ️ Since 19 Nov 2026, on-demand Lambda can run up to **30 minutes**. Exam questions are likely to still use **15**.

</details>

---

### 22. Central, policy-driven backups for EBS, RDS, DynamoDB, EFS and FSx across accounts, with immutable vaults.

- **A.** Data Lifecycle Manager
- **B.** AWS Backup (with Vault Lock)
- **C.** S3 Cross-Region Replication
- **D.** Manual snapshots

<details>
<summary>Answer</summary>

**B. AWS Backup (with Vault Lock)**

AWS Backup uses backup plans, copies across Regions and accounts, and Vault Lock for WORM. DLM handles EBS snapshots only.

</details>

---

### 23. Cheapest EBS volume for big sequential reads like log processing or data warehousing, with high throughput.

- **A.** gp3
- **B.** io2
- **C.** st1 (Throughput Optimized HDD)
- **D.** sc1 (Cold HDD)

<details>
<summary>Answer</summary>

**C. st1 (Throughput Optimized HDD)**

st1 is for frequently accessed throughput workloads. sc1 is the cheapest, for cold data. Neither HDD type can be a boot volume. gp3 is the general default and io2 is for high-IOPS databases.

</details>

---

### 24. Shared POSIX file storage that hundreds of Linux instances in several AZs mount at the same time.

- **A.** EBS Multi-Attach
- **B.** Amazon EFS
- **C.** FSx for Windows
- **D.** Instance store

<details>
<summary>Answer</summary>

**B. Amazon EFS**

EFS is regional NFS that scales automatically, with IA lifecycle tiers. It has General Purpose and Max I/O performance modes and Elastic or Provisioned throughput.

</details>

---

### 25. Migrate NetApp storage that serves NFS, SMB and iSCSI from the same data, with snapshots and cloning.

- **A.** FSx for Lustre
- **B.** FSx for NetApp ONTAP
- **C.** FSx for OpenZFS
- **D.** FSx for Windows File Server

<details>
<summary>Answer</summary>

**B. FSx for NetApp ONTAP**

FSx family: Windows (SMB, AD), Lustre (HPC, S3-linked), ONTAP (multi-protocol, NetApp), OpenZFS (moving ZFS/Linux NFS workloads).

</details>

---

### 26. Give a user temporary download access to one private S3 object without making it public.

- **A.** S3 presigned URL
- **B.** Bucket policy allowing *
- **C.** CORS
- **D.** Turn off Block Public Access

<details>
<summary>Answer</summary>

**A. S3 presigned URL**

A presigned URL uses the signer's permissions until it expires. Other S3 basics: versioning, MFA Delete, Object Lock, event notifications, Transfer Acceleration, and multipart upload (required over 5 GB).

</details>

---

### 27. Archive data accessed about once a quarter that must come back in milliseconds when requested, as cheaply as possible.

- **A.** S3 Standard-IA
- **B.** Glacier Instant Retrieval
- **C.** Glacier Flexible Retrieval
- **D.** Glacier Deep Archive

<details>
<summary>Answer</summary>

**B. Glacier Instant Retrieval**

Glacier Instant Retrieval gives millisecond access and is cheaper than Standard-IA for data accessed about quarterly (90-day minimum). Flexible Retrieval takes minutes to hours. Deep Archive takes hours.

</details>

---

### 28. Replace physical tape backups and keep using the existing backup software (Veeam, NetBackup).

- **A.** S3 File Gateway
- **B.** Tape Gateway
- **C.** Volume Gateway, stored mode
- **D.** AWS Backup

<details>
<summary>Answer</summary>

**B. Tape Gateway**

Tape Gateway presents a virtual tape library that archives to S3 and Glacier. File Gateway is for NFS/SMB, Volume Gateway is for iSCSI, and FSx File Gateway caches FSx for Windows on-premises.

⚠️ FSx File Gateway is closed to new customers. Existing customers can still use it.

</details>

---
