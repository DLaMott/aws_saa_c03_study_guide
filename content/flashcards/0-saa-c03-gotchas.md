# AWS SAA-C03 Gotcha Flashcards

Exam domains, the service comparisons that come up most, and the traps from three Tutorials Dojo practice tests.

45 cards. Click **Answer** to reveal each one.

### 1. Which SAA-C03 domain carries the most weight on the exam?

- **A.** Design Resilient Architectures (26%)
- **B.** Design Secure Architectures (30%)
- **C.** Design High-Performing Architectures (24%)
- **D.** Design Cost-Optimized Architectures (20%)

<details>
<summary>Answer</summary>

**B. Design Secure Architectures (30%)**

The weights are Secure 30%, Resilient 26%, High-Performing 24%, Cost-Optimized 20%. Security questions also show up inside the other three domains.

</details>

---

### 2. What do you need to pass, and how is the exam scored?

- **A.** 700/1000; wrong answers cost points
- **B.** 720/1000; no penalty for guessing; 15 of the 65 questions are unscored
- **C.** 750/1000; every question is scored
- **D.** 72% raw score; multi-select questions get partial credit

<details>
<summary>Answer</summary>

**B. 720/1000; no penalty for guessing; 15 of the 65 questions are unscored**

720 scaled score. 50 questions count and 15 are unscored pilot questions. A wrong answer costs nothing, so never leave one blank.

</details>

---

### 3. Route 53: how do you point the zone apex (example.com) at an ALB?

- **A.** CNAME record to the ALB DNS name
- **B.** A record with the ALB's static IP
- **C.** Alias A record pointing to the ALB
- **D.** Alias CNAME record

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**C. Alias A record pointing to the ALB**

A CNAME can't live at the zone apex, and ALBs don't have static IPs. Use an alias A (or AAAA) record. Queries to alias records for AWS resources are free.

</details>

---

### 4. You want only one IP address to reach an EC2 instance in a default VPC. What's the simplest change?

- **A.** Add a NACL inbound rule allowing that IP
- **B.** Add a security group inbound rule allowing only that IP
- **C.** Change the route table
- **D.** Add a NACL deny rule for 0.0.0.0/0

<details>
<summary>Answer</summary>

**B. Add a security group inbound rule allowing only that IP**

The default NACL already allows all traffic, and security groups only allow what you list. One SG rule with source x.x.x.x/32 does it. NACLs are stateless, support deny rules, and work at the subnet level.

</details>

---

### 5. Which is stateful?

- **A.** Network ACL
- **B.** Security group
- **C.** Both
- **D.** Neither

<details>
<summary>Answer</summary>

**B. Security group**

Security groups are stateful: return traffic is allowed automatically, and they only have allow rules. NACLs are stateless, so you must also allow ephemeral return ports, and their rules are evaluated in number order.

</details>

---

### 6. Which two services use free VPC gateway endpoints?

- **A.** S3 and DynamoDB
- **B.** S3 and SQS
- **C.** DynamoDB and KMS
- **D.** S3 and EC2 API

<details>
<summary>Answer</summary>

**A. S3 and DynamoDB**

Gateway endpoints exist only for S3 and DynamoDB. They're free and work through route-table entries. Every other service uses an interface endpoint (an ENI in your subnet, billed hourly).

</details>

---

### 7. Private-subnet instances need to download patches from the internet, and connections from outside must be blocked. Which option is highly available and managed?

- **A.** NAT instance
- **B.** Internet gateway on the private subnet
- **C.** NAT Gateway (one per AZ, in a public subnet)
- **D.** Egress-only internet gateway

> _Missed on TD Test 6. The instances use IPv4._

<details>
<summary>Answer</summary>

**C. NAT Gateway (one per AZ, in a public subnet)**

A NAT Gateway is managed and redundant within its AZ, so deploy one per AZ for full high availability. An egress-only IGW is only for IPv6. A NAT instance is something you'd have to manage yourself.

</details>

---

### 8. VPC A peers with B, and B peers with C. Can A reach C?

- **A.** Yes, peering is transitive
- **B.** No. Peer A to C directly, or use a Transit Gateway
- **C.** Yes, if route tables allow it
- **D.** Only within the same Region

<details>
<summary>Answer</summary>

**B. No. Peer A to C directly, or use a Transit Gateway**

VPC peering is not transitive. For many VPCs (hub and spoke), use Transit Gateway. Peered VPCs also can't have overlapping CIDR ranges.

</details>

---

### 9. Which load balancer gives you static IPs and handles millions of TCP/UDP requests per second?

- **A.** Application Load Balancer
- **B.** Network Load Balancer
- **C.** Gateway Load Balancer
- **D.** Classic Load Balancer

<details>
<summary>Answer</summary>

**B. Network Load Balancer**

NLB is layer 4, has a static or Elastic IP per AZ, and has very low latency. ALB is layer 7 (path/host/header routing, redirects, Cognito authentication). GWLB inserts third-party security appliances using GENEVE.

</details>

---

### 10. How do you redirect all HTTP traffic on an ALB to HTTPS?

- **A.** Add a redirect action to the existing HTTP:80 listener that sends traffic to HTTPS:443
- **B.** Create a 443 listener that redirects HTTP
- **C.** Use a WAF rule
- **D.** Use a Route 53 redirect record

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**A. Add a redirect action to the existing HTTP:80 listener that sends traffic to HTTPS:443**

The redirect goes on the listener that receives the HTTP traffic, which is port 80.

</details>

---

### 11. CloudFront vs Global Accelerator: which one gives you two static anycast IPs and fast failover between Regions for non-HTTP (UDP) traffic?

- **A.** CloudFront
- **B.** Global Accelerator
- **C.** Route 53 latency routing
- **D.** Direct Connect

<details>
<summary>Answer</summary>

**B. Global Accelerator**

Global Accelerator uses the AWS backbone, gives static IPs, supports TCP/UDP, and does not cache. CloudFront is a CDN that caches HTTP/HTTPS content at edge locations.

</details>

---

### 12. CloudFront keeps sending requests to the origin, even for popular objects. What's the likely cause?

- **A.** The objects are too large
- **B.** Cache-Control max-age=0
- **C.** The origin group has two origins
- **D.** OAC is enabled

<details>
<summary>Answer</summary>

**B. Cache-Control max-age=0**

A TTL or max-age of 0 tells CloudFront not to cache the object, so every request goes to the origin.

</details>

---

### 13. How do you make sure users can reach a private S3 bucket only through CloudFront?

- **A.** Make the bucket public and use signed URLs
- **B.** Use Origin Access Control (OAC) and a bucket policy that allows only the distribution
- **C.** Configure CORS
- **D.** Use a VPC endpoint

<details>
<summary>Answer</summary>

**B. Use Origin Access Control (OAC) and a bucket policy that allows only the distribution**

OAC (which replaces the older OAI) plus a bucket policy scoped to the distribution. Signed URLs or signed cookies control which users can fetch content, on top of that.

</details>

---

### 14. A bucket receives 2,000 PUT and 3,500 GET requests per second under one prefix. What should you do?

- **A.** Add random prefixes
- **B.** Use byte-range fetches
- **C.** Nothing. S3 supports 3,500 PUT and 5,500 GET per second per prefix
- **D.** Enable Transfer Acceleration

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**C. Nothing. S3 supports 3,500 PUT and 5,500 GET per second per prefix**

Per prefix, S3 handles 3,500 PUT/COPY/POST/DELETE and 5,500 GET/HEAD requests per second, and it scales automatically. Randomizing prefixes is outdated advice.

</details>

---

### 15. What's the cheapest S3 class for files that are easy to recreate and accessed infrequently, but need millisecond access?

- **A.** S3 Standard-IA
- **B.** S3 One Zone-IA
- **C.** Glacier Deep Archive
- **D.** S3 Intelligent-Tiering

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. S3 One Zone-IA**

"Easily reproducible" or "can be recreated" means losing one AZ is acceptable, so choose One Zone-IA. Standard-IA costs more because it stores data across 3 or more AZs.

</details>

---

### 16. What are the minimum storage durations for S3 classes?

- **A.** IA classes 30 days; Glacier Instant/Flexible 90 days; Deep Archive 180 days
- **B.** Every class is 30 days
- **C.** IA 60 days; Glacier 120 days; Deep Archive 365 days
- **D.** None

<details>
<summary>Answer</summary>

**A. IA classes 30 days; Glacier Instant/Flexible 90 days; Deep Archive 180 days**

Objects deleted early are still billed for the minimum period. That's why short-lived data (under 30 days) should stay in S3 Standard.

</details>

---

### 17. How long does a standard retrieval from Glacier Deep Archive take?

- **A.** Milliseconds
- **B.** 1–5 minutes
- **C.** Up to 12 hours (bulk retrieval up to 48 hours)
- **D.** 3–5 hours

<details>
<summary>Answer</summary>

**C. Up to 12 hours (bulk retrieval up to 48 hours)**

Glacier Instant Retrieval returns data in milliseconds. Flexible Retrieval takes 1–5 minutes (expedited), 3–5 hours (standard), or 5–12 hours (bulk). Deep Archive takes up to 12 hours, or up to 48 hours for bulk.

</details>

---

### 18. Records must never be modified or deleted (WORM), and every object access must be audited. Which combination?

- **A.** Versioning plus CloudTrail management events
- **B.** S3 Object Lock plus CloudTrail data events
- **C.** MFA Delete plus Config
- **D.** Object Lock plus CloudTrail management events

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**B. S3 Object Lock plus CloudTrail data events**

Object Lock gives you WORM storage (compliance mode can't be overridden, even by root). Object-level operations like GetObject and PutObject are data events. Management events only cover control-plane calls like CreateBucket.

</details>

---

### 19. What do you need for S3 Cross-Region Replication?

- **A.** Versioning on both buckets; only new objects replicate (use Batch Replication for existing ones)
- **B.** The same KMS key in both Regions
- **C.** Buckets with the same name
- **D.** Nothing extra; existing objects replicate automatically

<details>
<summary>Answer</summary>

**A. Versioning on both buckets; only new objects replicate (use Batch Replication for existing ones)**

Replication requires versioning on both the source and destination buckets, plus an IAM role. Objects that already exist need S3 Batch Replication.

</details>

---

### 20. What's the maximum IOPS for a 10 GiB io1 volume?

- **A.** 300
- **B.** 500
- **C.** 800
- **D.** 3,000

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. 500**

io1 allows at most 50 IOPS per GiB, so 10 GiB × 50 = 500. io2 (all io2 volumes are now Block Express) allows 1,000 IOPS per GiB; older material says 500. gp3 has a 3,000 IOPS baseline at any size.

</details>

---

### 21. Can you use an EBS volume while a snapshot of it is in progress?

- **A.** No
- **B.** Read-only
- **C.** Yes, fully
- **D.** Only if the instance is stopped

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**C. Yes, fully**

Snapshots are incremental and point-in-time, and the volume stays fully usable while one is taken.

</details>

---

### 22. How do you encrypt an existing unencrypted EBS volume?

- **A.** Turn on encryption in the volume settings
- **B.** Take a snapshot, copy it with encryption enabled, and create a new volume from the copy
- **C.** Enable encryption by default and it converts automatically
- **D.** It can't be done

<details>
<summary>Answer</summary>

**B. Take a snapshot, copy it with encryption enabled, and create a new volume from the copy**

You can't encrypt an existing volume in place, and the same is true for RDS. Encryption by default is a per-Region setting and only applies to new volumes.

</details>

---

### 23. Which EBS volume types support Multi-Attach?

- **A.** gp2 and gp3
- **B.** io1 and io2, with all instances in the same AZ
- **C.** Every type
- **D.** st1 and sc1

<details>
<summary>Answer</summary>

**B. io1 and io2, with all instances in the same AZ**

Only Provisioned IOPS (io1/io2) volumes support Multi-Attach, and the instances must be in the same AZ. If you need shared storage across AZs, use EFS (Linux) or FSx.

</details>

---

### 24. You need Windows file storage with SMB, NTFS, Active Directory integration and DFS. Which service?

- **A.** FSx for Lustre
- **B.** EFS
- **C.** FSx for Windows File Server
- **D.** S3 File Gateway

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**C. FSx for Windows File Server**

Anything Windows, SMB or AD points to FSx for Windows. FSx for Lustre is Linux high-performance computing and integrates with S3. EFS is Linux NFS. FSx for NetApp ONTAP supports both NFS and SMB.

</details>

---

### 25. On-premises servers need iSCSI volumes backed by the cloud, with primary data in S3 and frequently used data cached locally. Which gateway?

- **A.** Volume Gateway, stored mode
- **B.** Volume Gateway, cached mode
- **C.** S3 File Gateway
- **D.** Tape Gateway

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**B. Volume Gateway, cached mode**

Cached mode keeps the primary copy in S3 and hot data on-premises. Stored mode keeps the full copy on-premises and backs it up asynchronously to S3. If the question says NFS or SMB, choose File Gateway.

</details>

---

### 26. Data has to move to AWS storage over Direct Connect, using a fully managed and accelerated service. Which option?

- **A.** DataSync agent over the internet
- **B.** DataSync agent using a VPC (PrivateLink) service endpoint
- **C.** Tape Gateway
- **D.** Snowball Edge

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. DataSync agent using a VPC (PrivateLink) service endpoint**

DataSync handles online transfers to S3, EFS and FSx. With Direct Connect, use a VPC endpoint so traffic stays private. Snowball is for offline transfers or very large data sets with limited bandwidth.

</details>

---

### 27. What's the difference between Multi-AZ and a read replica in RDS?

- **A.** Multi-AZ is for availability (synchronous standby, no reads); read replicas scale reads (asynchronous)
- **B.** Both scale reads
- **C.** Multi-AZ replicates asynchronously
- **D.** Read replicas fail over automatically

<details>
<summary>Answer</summary>

**A. Multi-AZ is for availability (synchronous standby, no reads); read replicas scale reads (asynchronous)**

A classic Multi-AZ standby can't serve reads, and it lets patching and scaling happen with minimal downtime. Multi-AZ DB clusters have readable standbys, but on the exam assume the classic behavior.

</details>

---

### 28. You need cross-Region read replication with less than 1 second of lag, and fast disaster recovery. Which option?

- **A.** RDS MySQL cross-Region read replica
- **B.** Aurora Global Database (or an Aurora cross-Region replica)
- **C.** DynamoDB Streams
- **D.** RDS Multi-AZ

> _Missed on TD Test 6._

<details>
<summary>Answer</summary>

**B. Aurora Global Database (or an Aurora cross-Region replica)**

Aurora replicates at the storage layer: 6 copies across 3 AZs and up to 15 replicas. Global Database replicates across Regions in under a second, with an RPO of about 1 second and an RTO under 1 minute.

ℹ️ **Exam numbers vs. current docs:** exam material often says Aurora Global Database has **RPO about 1 second** and **RTO under 1 minute**. Current AWS recovery guidance is less specific: unplanned failover has an RPO **typically measured in seconds** and usually completes **within a few minutes**. A **planned switchover** has **no data loss**.

</details>

---

### 29. A single-instance Aurora cluster (no replicas) fails. What happens?

- **A.** The CNAME flips to a replica
- **B.** Aurora tries to create a new instance in the same AZ, on a best-effort basis
- **C.** It fails over to another Region
- **D.** Data is lost

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**B. Aurora tries to create a new instance in the same AZ, on a best-effort basis**

With replicas, Aurora promotes one and flips the CNAME (about 30 seconds). Without replicas, it recreates the instance and the data stays safe in the cluster storage.

</details>

---

### 30. Lambda functions are exhausting RDS connections during spikes. What's the fix?

- **A.** Bigger DB instance
- **B.** RDS Proxy
- **C.** ElastiCache
- **D.** Read replicas

<details>
<summary>Answer</summary>

**B. RDS Proxy**

RDS Proxy pools and shares database connections, and it also speeds up failover and supports IAM authentication.

</details>

---

### 31. DynamoDB reads need microsecond latency with no app rewrite. Which option?

- **A.** ElastiCache Redis
- **B.** DAX
- **C.** Global tables
- **D.** On-demand capacity

<details>
<summary>Answer</summary>

**B. DAX**

DAX is an in-memory cache built for DynamoDB and works through the same API. Global tables give you multi-Region, multi-active replication.

</details>

---

### 32. ElastiCache: Redis or Memcached?

- **A.** Memcached: replication, persistence, Multi-AZ
- **B.** Redis: replication, persistence, backups, pub/sub, sorted sets. Memcached: simple, multithreaded, no persistence
- **C.** They're identical
- **D.** Only Redis supports sessions

<details>
<summary>Answer</summary>

**B. Redis: replication, persistence, backups, pub/sub, sorted sets. Memcached: simple, multithreaded, no persistence**

If the question mentions HA, failover, leaderboards or persistence, choose Redis. If it asks for the simplest possible cache, multithreaded, with Auto Discovery, choose Memcached.

</details>

---

### 33. Orders are being processed twice from a standard SQS queue. What's the fix?

- **A.** Raise the visibility timeout
- **B.** Switch to a FIFO queue (exactly-once processing, ordering)
- **C.** Add a DLQ
- **D.** Use long polling

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. Switch to a FIFO queue (exactly-once processing, ordering)**

Standard queues deliver at least once, so duplicates can happen. FIFO queues deduplicate. Raise the visibility timeout when a message reappears before the consumer has finished processing it.

</details>

---

### 34. Kinesis Data Streams or Data Firehose: which one loads streaming data into S3/Redshift/OpenSearch with no code and no shards?

- **A.** Data Streams
- **B.** Data Firehose
- **C.** Both
- **D.** MSK

<details>
<summary>Answer</summary>

**B. Data Firehose**

Firehose is near real-time, fully managed and serverless, and delivers to destinations. Data Streams is real-time with custom consumers, shards and replay (retention from 24 hours up to 365 days).

</details>

---

### 35. Which Auto Scaling policy uses CloudWatch alarm thresholds with multiple scaling adjustments?

- **A.** Target tracking
- **B.** Step scaling
- **C.** Scheduled
- **D.** Predictive

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**B. Step scaling**

Target tracking keeps a metric at a target value, like a thermostat. Step scaling applies different adjustments depending on how far the alarm is breached. Predictive scaling launches capacity ahead of forecasted load. Scheduled scaling is for known times.

</details>

---

### 36. Placement groups: which one gives the lowest latency between instances but sits in a single AZ?

- **A.** Spread
- **B.** Partition
- **C.** Cluster
- **D.** Dedicated

<details>
<summary>Answer</summary>

**C. Cluster**

Cluster is for HPC (same AZ, close together). Spread puts each instance on separate hardware, with at most 7 instances per AZ. Partition is for Hadoop, Cassandra and Kafka. If a cluster group hits a capacity error, stop and start all its instances, then retry.

</details>

---

### 37. Linux HPC needs OS-bypass networking with lower latency than TCP. Which option?

- **A.** ENI
- **B.** ENA
- **C.** EFA
- **D.** Elastic IP

> _ENA and EFA were mixed up on TD Tests 4 and 5._

<details>
<summary>Answer</summary>

**C. EFA**

EFA provides OS-bypass (MPI, NCCL) for HPC and ML, and the OS-bypass part only works on Linux. For Windows, or just cheap enhanced networking, choose ENA. An ENI is just a virtual network card.

</details>

---

### 38. Your identity store is LDAP and doesn't support SAML. How do users get AWS access?

- **A.** IAM Identity Center directly
- **B.** A custom identity broker that calls STS for temporary credentials
- **C.** Create IAM users for everyone
- **D.** Cognito user pools

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. A custom identity broker that calls STS for temporary credentials**

If the question says not SAML-compatible, the answer is a custom broker plus STS (GetFederationToken or AssumeRole). If the store supports SAML 2.0, use IAM Identity Center or IAM SAML federation.

</details>

---

### 39. What does an SCP do?

- **A.** Grants permissions to member accounts
- **B.** Sets the maximum permissions for member accounts (it never grants anything), including their root users
- **C.** Applies to the management account
- **D.** Replaces IAM policies

<details>
<summary>Answer</summary>

**B. Sets the maximum permissions for member accounts (it never grants anything), including their root users**

An SCP is a guardrail. A user's effective permissions are what both the SCP and their IAM policy allow, and an explicit deny anywhere wins. SCPs don't apply to the management account.

</details>

---

### 40. KMS or CloudHSM: which one is single-tenant, gives you full control of the keys, and loses the keys for good if the HSM is zeroized with no backup?

- **A.** KMS
- **B.** CloudHSM
- **C.** Secrets Manager
- **D.** ACM

> _Missed on TD Test 5._

<details>
<summary>Answer</summary>

**B. CloudHSM**

With CloudHSM you manage the users and the keys, and AWS can't recover them. KMS is multi-tenant, managed by AWS, and integrated with most AWS services.

</details>

---

### 41. Which service has built-in automatic rotation for RDS credentials?

- **A.** SSM Parameter Store
- **B.** Secrets Manager
- **C.** KMS
- **D.** IAM

<details>
<summary>Answer</summary>

**B. Secrets Manager**

Secrets Manager rotates credentials natively using Lambda. Parameter Store is cheaper or free for config values and secure strings, but it has no built-in rotation.

</details>

---

### 42. Match the security service: which one finds PII in S3?

- **A.** GuardDuty
- **B.** Inspector
- **C.** Macie
- **D.** Shield

<details>
<summary>Answer</summary>

**C. Macie**

Macie finds PII in S3. GuardDuty detects threats from CloudTrail, VPC Flow Logs and DNS logs. Inspector scans EC2, ECR and Lambda for vulnerabilities. Shield protects against DDoS. WAF filters layer-7 traffic like SQL injection and XSS and does rate limiting.

</details>

---

### 43. Where do you request the ACM certificate for a regional API Gateway in us-east-2?

- **A.** us-east-1
- **B.** us-east-2 (the same Region as the API)
- **C.** Any Region
- **D.** Import it into IAM only

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. us-east-2 (the same Region as the API)**

Only CloudFront and edge-optimized APIs need the certificate in us-east-1. Regional resources like ALBs and regional APIs need it in their own Region.

</details>

---

### 44. "Least operational overhead": you need to automatically disable IAM access keys older than 90 days. Which option?

- **A.** A custom Lambda on a cron schedule
- **B.** The AWS Config managed rule access-keys-rotated with automatic remediation (EventBridge/SSM)
- **C.** A CloudTrail Insights alert
- **D.** A manual monthly report

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. The AWS Config managed rule access-keys-rotated with automatic remediation (EventBridge/SSM)**

For compliance checks, start with a Config managed rule plus remediation. Config records configuration state, CloudTrail records who called which API, CloudWatch handles metrics, logs and alarms, and EventBridge reacts to events.

</details>

---

### 45. RPO of 60 seconds and RTO of 1 hour, as cheaply as possible. Which DR strategy?

- **A.** Backup and restore
- **B.** Pilot light (for example, Elastic Disaster Recovery with continuous replication)
- **C.** Multi-site active-active
- **D.** Warm standby at full scale

> _Missed on TD Test 6._

<details>
<summary>Answer</summary>

**B. Pilot light (for example, Elastic Disaster Recovery with continuous replication)**

From cheapest and slowest to most expensive and fastest: backup and restore (hours), pilot light (core data replicated, compute off, tens of minutes), warm standby (scaled-down copy running, minutes), multi-site (near zero). Pick the cheapest one that meets the RTO and RPO.

</details>

---
