# SAA-C03 Flashcards: Extra Exam Topics

DynamoDB, serverless, deployments, security, governance and more. Some cards have **two** correct answers, like the multiple-response questions on the exam.

36 cards. Pick your answer, then check it.

### 1. An app makes 80 strongly consistent reads per second of 6 KB items from a DynamoDB table. How many RCUs does it need?

- **A.** 480
- **B.** 80
- **C.** 160
- **D.** 120

<details>
<summary>Answer</summary>

**C. 160**

Round 6 KB up to 8 KB, which is 2 RCUs per read. 80 × 2 = 160. Eventually consistent reads would need 80.

</details>

---

### 2. An app writes 10 items per second, each 2.5 KB, using **transactional** writes. How many WCUs does it need?

- **A.** 25
- **B.** 30
- **C.** 50
- **D.** 60

<details>
<summary>Answer</summary>

**D. 60**

Round 2.5 KB up to 3 KB: 10 × 3 = 30 WCUs. Transactions double it to 60.

</details>

---

### 3. An existing DynamoDB table is keyed on `user_id`. The app now needs to query by `email`. What should you add?

- **A.** A local secondary index (LSI)
- **B.** A global secondary index (GSI)
- **C.** DynamoDB Streams
- **D.** A second sort key

<details>
<summary>Answer</summary>

**B. A global secondary index (GSI)**

A GSI can use a new partition key and can be added at any time. An LSI keeps the same partition key and can only be created with the table.

</details>

---

### 4. Which TWO statements about DynamoDB secondary indexes are true? (Choose TWO.)

- **A.** An LSI can be added to an existing table at any time
- **B.** A GSI must use the table's partition key
- **C.** An LSI can only be created when the table is created
- **D.** A GSI supports only eventually consistent reads
- **E.** A GSI shares the table's provisioned capacity

<details>
<summary>Answer</summary>

**C and D**

- **C.** An LSI can only be created when the table is created
- **D.** A GSI supports only eventually consistent reads

A GSI has its own keys and capacity and is eventually consistent. An LSI shares the table's partition key and capacity, supports strong reads, and exists only if created with the table.

</details>

---

### 5. A table uses today's date as its partition key. Writes are throttled even though the table has spare capacity. What's the best fix?

- **A.** Turn on point-in-time recovery
- **B.** Choose a partition key with many distinct, evenly used values
- **C.** Add a local secondary index
- **D.** Switch to eventually consistent reads

<details>
<summary>Answer</summary>

**B. Choose a partition key with many distinct, evenly used values**

All of today's writes hit one key value, creating a hot partition. Each partition is limited to 1,000 WCUs per second.

</details>

---

### 6. A transfer must debit one DynamoDB item and credit another, with both changes succeeding or neither. What should you use?

- **A.** DynamoDB Streams
- **B.** DAX
- **C.** DynamoDB transactions
- **D.** BatchWriteItem

<details>
<summary>Answer</summary>

**C. DynamoDB transactions**

Transactions are all or nothing across items and tables, and cost double the capacity. A batch write is not atomic.

</details>

---

### 7. A SaaS company sells Basic and Pro tiers of its API, each with a different request limit and quota. What should it use?

- **A.** An HTTP API with API keys
- **B.** An Application Load Balancer with sticky sessions
- **C.** A WebSocket API
- **D.** A REST API with usage plans and API keys

<details>
<summary>Answer</summary>

**D. A REST API with usage plans and API keys**

Usage plans and API keys are REST API features. API keys identify clients; they are not authentication.

</details>

---

### 8. Which TWO features require an API Gateway REST API instead of an HTTP API? (Choose TWO.)

- **A.** Lambda integration
- **B.** CORS
- **C.** IAM authorization
- **D.** Response caching
- **E.** Attaching AWS WAF

<details>
<summary>Answer</summary>

**D and E**

- **D.** Response caching
- **E.** Attaching AWS WAF

Caching and WAF are REST-only. HTTP APIs also support IAM authorization, Lambda integration and CORS.

</details>

---

### 9. What are the default and maximum cache TTLs for API Gateway caching?

- **A.** Default 60 seconds, maximum 300 seconds
- **B.** Default 3600 seconds, maximum 86400 seconds
- **C.** Default 0 seconds, maximum 900 seconds
- **D.** Default 300 seconds, maximum 3600 seconds

<details>
<summary>Answer</summary>

**D. Default 300 seconds, maximum 3600 seconds**

A TTL of 0 turns caching off.

</details>

---

### 10. An API must check tokens issued by a company's own custom authentication system. Which option fits?

- **A.** A Lambda authorizer
- **B.** IAM authorization
- **C.** A usage plan
- **D.** API keys

<details>
<summary>Answer</summary>

**A. A Lambda authorizer**

A Lambda authorizer runs your own logic. Don't use API keys for authentication.

</details>

---

### 11. A workflow waits up to three days for a manager to approve a request. Which Step Functions workflow type should you use?

- **A.** Either Express type with retries
- **B.** Standard
- **C.** Asynchronous Express
- **D.** Synchronous Express

<details>
<summary>Answer</summary>

**B. Standard**

Standard runs for up to 1 year and supports waiting for a callback. Express is limited to 5 minutes.

</details>

---

### 12. A service runs a very high volume of short, idempotent IoT processing workflows, each finishing within seconds. Which is the best fit?

- **A.** Standard workflows
- **B.** Express workflows
- **C.** AWS Batch
- **D.** One long-running Lambda function

<details>
<summary>Answer</summary>

**B. Express workflows**

Express is built for high-volume, short work. Asynchronous Express is at-least-once, so steps should be idempotent.

</details>

---

### 13. A Beanstalk update must cause no downtime, keep **full capacity**, and update the existing environment in batches. Which deployment policy is it?

- **A.** All at once
- **B.** Blue/green
- **C.** Rolling
- **D.** Rolling with additional batch

<details>
<summary>Answer</summary>

**D. Rolling with additional batch**

It adds a batch first, so capacity never drops. Plain rolling takes a batch out of service.

</details>

---

### 14. A team wants to send a small share of production traffic to a new Beanstalk version before shifting everyone. Which policy fits?

- **A.** All at once
- **B.** Rolling with additional batch
- **C.** Traffic splitting
- **D.** Rolling

<details>
<summary>Answer</summary>

**C. Traffic splitting**

Traffic splitting is canary testing and needs an Application Load Balancer.

</details>

---

### 15. A team will rebuild and terminate Beanstalk environments often, but the RDS database must stay running and independent. What's the best design?

- **A.** Create the database inside the environment and use rolling updates
- **B.** Use an all-at-once deployment so the database isn't touched
- **C.** Store the database files on the instances' root volumes
- **D.** Create the RDS database outside Beanstalk and pass the connection details to the application

<details>
<summary>Answer</summary>

**D. Create the RDS database outside Beanstalk and pass the connection details to the application**

A database created inside an environment is tied to its lifecycle and deletion policy.

</details>

---

### 16. An application needs to encrypt a 100 MB file with a KMS key. What should it do?

- **A.** Call GenerateDataKey, encrypt locally with the data key, and store the encrypted data key with the file
- **B.** Send the file to the KMS Encrypt API
- **C.** Store the plaintext data key next to the file
- **D.** Upload the file to KMS

<details>
<summary>Answer</summary>

**A. Call GenerateDataKey, encrypt locally with the data key, and store the encrypted data key with the file**

KMS Encrypt accepts at most 4 KB. This pattern is envelope encryption.

</details>

---

### 17. A key might still be needed, but nobody should be able to use it for now. What's the safest action?

- **A.** Disable the KMS key
- **B.** Remove all CloudTrail logs for the key
- **C.** Delete the key immediately
- **D.** Schedule deletion with a 1-day waiting period

<details>
<summary>Answer</summary>

**A. Disable the KMS key**

Disabling can be undone. Keys can't be deleted immediately; the waiting period is 7 to 30 days.

</details>

---

### 18. A monitoring vendor needs access to your AWS account. Which TWO steps follow best practice? (Choose TWO.)

- **A.** Require the vendor's ExternalId in the role's trust policy
- **B.** Share the root user password with MFA
- **C.** Create a cross-account IAM role for the vendor to assume
- **D.** Make the monitored resources public
- **E.** Create an IAM user and email its access keys

<details>
<summary>Answer</summary>

**A and C**

- **A.** Require the vendor's ExternalId in the role's trust policy
- **C.** Create a cross-account IAM role for the vendor to assume

A role gives temporary credentials, and the ExternalId prevents the confused deputy problem.

</details>

---

### 19. How do you protect EC2 instance role credentials against SSRF attacks on the metadata service?

- **A.** Store access keys in user data
- **B.** Turn on detailed monitoring
- **C.** Require IMDSv2
- **D.** Use an Elastic IP

<details>
<summary>Answer</summary>

**C. Require IMDSv2**

IMDSv2 requires a session token obtained with a PUT request.

</details>

---

### 20. In the shared responsibility model, which TWO are the customer's job for an application on EC2? (Choose TWO.)

- **A.** Patching the guest operating system
- **B.** Maintaining the physical hosts
- **C.** Configuring security groups
- **D.** Securing the data center buildings
- **E.** Patching the virtualization layer

<details>
<summary>Answer</summary>

**A and C**

- **A.** Patching the guest operating system
- **C.** Configuring security groups

AWS secures the cloud itself. You secure what you run and configure in it.

</details>

---

### 21. An RDS database in a CloudFormation stack must keep running after the stack is deleted. What should you set?

- **A.** DeletionPolicy: Delete
- **B.** DeletionPolicy: Retain
- **C.** Drift detection
- **D.** A change set

<details>
<summary>Answer</summary>

**B. DeletionPolicy: Retain**

Retain keeps the resource. Snapshot would save a snapshot but delete the database.

</details>

---

### 22. Which TWO practices are part of immutable infrastructure? (Choose TWO.)

- **A.** SSH into servers to apply patches
- **B.** Replace instances instead of changing them
- **C.** Hand-edit settings during an incident and leave them
- **D.** Keep user sessions on each instance's local disk
- **E.** Leave the previous working version unchanged so you can roll back to it

<details>
<summary>Answer</summary>

**B and E**

- **B.** Replace instances instead of changing them
- **E.** Leave the previous working version unchanged so you can roll back to it

Replacing instead of editing in place reduces configuration drift and makes rollback simpler.

</details>

---

### 23. With the default termination policy, what does an Auto Scaling group consider **first** when scaling in?

- **A.** Balance across Availability Zones
- **B.** The instance with the lowest CPU use
- **C.** The newest instance
- **D.** The instance closest to the next billing hour

<details>
<summary>Answer</summary>

**A. Balance across Availability Zones**

Zone balance comes first, then outdated configurations, then the next billing hour.

</details>

---

### 24. Developers must launch only company-approved infrastructure, without broad IAM permissions. Which service fits?

- **A.** AWS Compute Optimizer
- **B.** AWS Data Exchange
- **C.** AWS X-Ray
- **D.** AWS Service Catalog

<details>
<summary>Answer</summary>

**D. AWS Service Catalog**

Approved products go in portfolios, and a launch constraint role creates the resources.

</details>

---

### 25. Which service uses utilization metrics to recommend better EC2, EBS and Lambda sizing?

- **A.** AWS Compute Optimizer
- **B.** AWS Health Dashboard
- **C.** AWS Budgets
- **D.** AWS Service Catalog

<details>
<summary>Answer</summary>

**A. AWS Compute Optimizer**

Compute Optimizer recommends rightsizing. Budgets only tracks cost and usage thresholds and acts on them.

</details>

---

### 26. The operations team wants an automatic alert about scheduled AWS maintenance affecting its resources. What should it use?

- **A.** An Amazon EventBridge rule for AWS Health events, with an SNS target
- **B.** A CloudTrail trail
- **C.** An AWS X-Ray trace map
- **D.** A Compute Optimizer export

<details>
<summary>Answer</summary>

**A. An Amazon EventBridge rule for AWS Health events, with an SNS target**

AWS Health events can go to EventBridge, where a rule can send them to targets such as SNS.

</details>

---

### 27. Requests pass through several microservices and are sometimes slow. Which service shows where the time is spent?

- **A.** AWS Config
- **B.** AWS CloudTrail
- **C.** Amazon Inspector
- **D.** AWS X-Ray

<details>
<summary>Answer</summary>

**D. AWS X-Ray**

X-Ray traces a request across services. CloudTrail records API activity.

</details>

---

### 28. Which TWO services together store Kubernetes metrics queried with PromQL and show them on managed dashboards? (Choose TWO.)

- **A.** AWS CloudTrail
- **B.** Amazon Managed Grafana
- **C.** AWS Device Farm
- **D.** Amazon Managed Service for Prometheus
- **E.** AWS Data Exchange

<details>
<summary>Answer</summary>

**B and D**

- **B.** Amazon Managed Grafana
- **D.** Amazon Managed Service for Prometheus

Prometheus stores and queries the metrics; Grafana displays them.

</details>

---

### 29. Remote employees need to connect from their laptops to private resources in a VPC. Which service fits?

- **A.** AWS Client VPN
- **B.** VPC peering
- **C.** AWS Site-to-Site VPN
- **D.** AWS Global Accelerator

<details>
<summary>Answer</summary>

**A. AWS Client VPN**

Client VPN connects individual devices. Site-to-Site VPN connects whole networks.

</details>

---

### 30. A company wants ECS to manage containers on its own on-premises servers while AWS runs the control plane. What should it use?

- **A.** EKS Anywhere
- **B.** EKS Distro
- **C.** ECS Anywhere
- **D.** AWS Fargate

<details>
<summary>Answer</summary>

**C. ECS Anywhere**

ECS Anywhere uses the EXTERNAL launch type on your servers.

</details>

---

### 31. Which TWO statements about running Kubernetes on your own infrastructure are true? (Choose TWO.)

- **A.** EKS Distro is a fully managed AWS service
- **B.** With EKS Anywhere, you operate the clusters
- **C.** Fargate runs on your on-premises hardware
- **D.** EKS Distro is the Kubernetes distribution used by Amazon EKS
- **E.** With EKS Anywhere, AWS runs the control plane in an AWS Region

<details>
<summary>Answer</summary>

**B and D**

- **B.** With EKS Anywhere, you operate the clusters
- **D.** EKS Distro is the Kubernetes distribution used by Amazon EKS

EKS Anywhere is user-managed and builds on EKS Distro.

</details>

---

### 32. Which tool alerts you when **forecasted** monthly spend will exceed a limit?

- **A.** Cost and Usage Report
- **B.** AWS Compute Optimizer
- **C.** AWS Budgets
- **D.** AWS Artifact

<details>
<summary>Answer</summary>

**C. AWS Budgets**

Budgets alerts on actual or forecasted values and can run budget actions.

</details>

---

### 33. An app uploads millions of tiny records to S3, one object each, and request costs are high. A short delay is acceptable. What should it do?

- **A.** Use multipart upload for every record
- **B.** Turn on S3 Transfer Acceleration
- **C.** Buffer and combine records into fewer, larger objects before uploading
- **D.** Move each record to Standard-IA

<details>
<summary>Answer</summary>

**C. Buffer and combine records into fewer, larger objects before uploading**

Fewer objects means fewer paid PUT requests. Standard-IA also bills at least 128 KB per object.

</details>

---

### 34. A company needs low-cost disaster recovery for on-premises servers, with an RPO of seconds and an RTO of minutes. Which service fits?

- **A.** AWS Elastic Disaster Recovery
- **B.** AWS DataSync on a weekly schedule
- **C.** AWS Backup with daily backups
- **D.** AWS Snowball Edge

<details>
<summary>Answer</summary>

**A. AWS Elastic Disaster Recovery**

It replicates servers continuously and launches recovery instances when needed.

</details>

---

### 35. A team moves a self-managed MySQL database to Amazon RDS with small optimizations and no redesign. Which of the 7 Rs is this?

- **A.** Refactor
- **B.** Rehost
- **C.** Repurchase
- **D.** Replatform

<details>
<summary>Answer</summary>

**D. Replatform**

Replatform is lift, tinker and shift.

</details>

---

### 36. A company wants to test its mobile app on many real phones and tablets. Which service fits?

- **A.** AWS Device Farm
- **B.** AWS Amplify
- **C.** Amazon Kinesis Video Streams
- **D.** AWS Serverless Application Repository

<details>
<summary>Answer</summary>

**A. AWS Device Farm**

Device Farm tests on real, AWS-hosted devices.

</details>

---
