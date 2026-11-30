# SAA-C03 Flashcards: Cost-Optimized Architectures

Scenario practice for this exam area. Some cards have **two** correct answers.

24 cards. Click **Answer** to reveal each one.

### 1. Finance wants to group AWS costs by a `Project` resource tag. What must be done in Billing after tagging resources?

- **A.** Add every tag value to an SCP
- **B.** Turn on AWS X-Ray
- **C.** Create a tag policy and nothing else
- **D.** Activate the tag key as a cost allocation tag

<details>
<summary>Answer</summary>

**D. Activate the tag key as a cost allocation tag**

⚠️ **Trap:** Tagging a resource doesn't by itself activate its key for cost reports.

</details>

---

### 2. A cost allocation tag was activated late. The resources already had that tag in earlier months. Can the billing data be updated?

- **A.** No, activation can never affect past data
- **B.** Only by recreating every resource
- **C.** Yes, the management account can request a backfill for up to 12 months
- **D.** Yes, AWS creates tags that resources never had

<details>
<summary>Answer</summary>

**C. Yes, the management account can request a backfill for up to 12 months**

⚠️ **Trap:** A backfill can't invent tags that weren't on resources during the earlier period.

</details>

---

### 3. Which statement about **AWS Cost Anomaly Detection** is correct?

- **A.** It learns normal spending, and alert subscriptions have thresholds
- **B.** It automatically stops all expensive resources
- **C.** It only sends monthly invoices
- **D.** You must define normal spending for every day

<details>
<summary>Answer</summary>

**A. It learns normal spending, and alert subscriptions have thresholds**

⚠️ **Trap:** "Machine learning finds anomalies" doesn't mean alerts have no threshold settings.

</details>

---

### 4. A team expects AWS Budgets to send alerts **within seconds** of each new charge. What's wrong with this plan?

- **A.** Budgets requires an S3 website
- **B.** Budget information isn't real time
- **C.** Budgets works only after the month ends
- **D.** Budgets can't alert on costs

<details>
<summary>Answer</summary>

**B. Budget information isn't real time**

Budget information updates up to three times a day.

</details>

---

### 5. Which TWO are supported kinds of AWS Budgets actions? (Choose TWO.)

- **A.** Target specified EC2 or RDS instances for supported actions
- **B.** Apply an IAM policy or service control policy
- **C.** Reverse charges already incurred
- **D.** Rewrite application code
- **E.** Delete every resource in every service

<details>
<summary>Answer</summary>

**A and B**

Actions can be automatic or require approval, with supported action settings and account limits.

</details>

---

### 6. A new setup needs AWS's recommended detailed cost-and-usage export. What should it use?

- **A.** CUR 2.0 through AWS Data Exports
- **B.** An S3 access control list
- **C.** A CloudWatch CPU metric
- **D.** A VPC Flow Log

<details>
<summary>Answer</summary>

**A. CUR 2.0 through AWS Data Exports**

Older exam questions may simply say **Cost and Usage Report**.

</details>

---

### 7. Compute use will stay in one EC2 instance family and Region. You want the greater potential discount from that narrower commitment. Which plan fits?

- **A.** Database Savings Plan
- **B.** Compute Savings Plan
- **C.** EC2 Instance Savings Plan
- **D.** SageMaker AI Savings Plan

<details>
<summary>Answer</summary>

**C. EC2 Instance Savings Plan**

A Compute Savings Plan is more flexible. An EC2 Instance plan is narrower and can offer a larger discount.

</details>

---

### 8. A fault-tolerant batch job can restart from saved progress and has flexible timing. Which EC2 purchase option is usually cheapest?

- **A.** Dedicated Hosts
- **B.** Spot Instances
- **C.** On-Demand Capacity Reservations alone
- **D.** On-Demand Instances only

<details>
<summary>Answer</summary>

**B. Spot Instances**

⚠️ **Trap:** Cheapest is suitable here because the job **can handle interruption**.

</details>

---

### 9. S3 object access patterns are unknown and changing. Which storage class can automatically move eligible objects between access tiers?

- **A.** S3 Glacier Deep Archive only
- **B.** S3 Standard-IA
- **C.** S3 One Zone-IA
- **D.** S3 Intelligent-Tiering

<details>
<summary>Answer</summary>

**D. S3 Intelligent-Tiering**

It has a monitoring charge for eligible objects. Optional archive tiers can require restoration.

</details>

---

### 10. Logs are used often for a short period, then must be archived and finally deleted on a **known schedule**. What should you use?

- **A.** S3 lifecycle rules
- **B.** Manual downloads every day
- **C.** Cross-Region replication alone
- **D.** Transfer Acceleration

<details>
<summary>Answer</summary>

**A. S3 lifecycle rules**

Lifecycle rules can move and expire objects. Check retrieval time, minimum duration and request costs.

</details>

---

### 11. Private instances send large amounts of traffic through a NAT gateway to S3 in the **same Region**. Which change commonly removes NAT processing charges for that traffic?

- **A.** Add a second NAT gateway
- **B.** Add an S3 gateway endpoint and routes
- **C.** Use CloudFront signed cookies
- **D.** Add an internet gateway to private instances

<details>
<summary>Answer</summary>

**B. Add an S3 gateway endpoint and routes**

⚠️ **Trap:** A gateway endpoint also keeps this traffic on a private path. It doesn't replace NAT for general internet access.

</details>

---

### 12. Only two VPCs with non-overlapping addresses need direct private connectivity. No transit routing or central hub is needed. What's usually the simpler, lower-cost choice?

- **A.** Transit Gateway with extra attachments
- **B.** CloudFront between them
- **C.** VPC peering
- **D.** A VPN appliance in each VPC

<details>
<summary>Answer</summary>

**C. VPC peering**

⚠️ **Trap:** Transit Gateway helps larger hub designs, but it adds attachment and data-processing charges.

</details>

---

### 13. Development EC2 and RDS resources are needed only during working hours. Which approach can automate supported start and stop schedules?

- **A.** S3 Object Lock
- **B.** Cost Explorer reports alone
- **C.** A permanent larger commitment
- **D.** Instance Scheduler on AWS

<details>
<summary>Answer</summary>

**D. Instance Scheduler on AWS**

Stopping compute can reduce compute charges, but some storage and other charges remain. Check service stop limits.

</details>

---

### 14. A supported EBS gp2 volume doesn't need its capacity increased just to get more performance. Which volume type often lowers cost and allows performance to be set separately from size?

- **A.** io2 for every workload
- **B.** st1 for a boot volume
- **C.** sc1 for a busy database
- **D.** gp3

<details>
<summary>Answer</summary>

**D. gp3**

Compare the full capacity and extra performance cost for the actual workload.

</details>

---

### 15. DynamoDB traffic is new and unpredictable, with long quiet periods. Which capacity mode is a natural starting choice?

- **A.** A separate table per request
- **B.** On-demand
- **C.** A large fixed provisioned capacity
- **D.** A reserved commitment before measuring usage

<details>
<summary>Answer</summary>

**B. On-demand**

For steady, predictable traffic, compare provisioned capacity and suitable commitments.

</details>

---

### 16. A company needs organization-wide visibility into S3 storage usage and optimization patterns. Which tool is designed for this?

- **A.** Route 53 health checks
- **B.** AWS X-Ray
- **C.** S3 Storage Lens
- **D.** IAM Access Analyzer

<details>
<summary>Answer</summary>

**C. S3 Storage Lens**

S3 Storage Lens provides storage metrics across accounts, Regions and buckets, depending on configuration.

</details>

---

### 17. Another AWS account repeatedly downloads your dataset, and it should pay the request and transfer charges that **Requester Pays** covers. What should you enable?

- **A.** S3 Requester Pays
- **B.** A public bucket
- **C.** S3 Object Lock
- **D.** S3 Replication Time Control

<details>
<summary>Answer</summary>

**A. S3 Requester Pays**

Requesters must authenticate and acknowledge payment. The bucket owner still pays for storage.

</details>

---

### 18. Compute Optimizer normally uses 14 days of CloudWatch metrics. Which paid option extends the lookback for supported recommendations to **93 days**?

- **A.** AWS Artifact
- **B.** Enhanced infrastructure metrics
- **C.** Detailed billing alerts
- **D.** S3 versioning

<details>
<summary>Answer</summary>

**B. Enhanced infrastructure metrics**

A longer history can capture patterns that a short window misses.

</details>

---

### 19. A system accepts an RTO and RPO of several hours. Both backup-and-restore and warm standby meet the targets. Which is usually the cheaper choice?

- **A.** Warm standby
- **B.** Full-capacity hot standby
- **C.** Multi-site active/active
- **D.** Backup and restore

<details>
<summary>Answer</summary>

**D. Backup and restore**

⚠️ **Trap:** First prove the cheaper design meets **both recovery targets**, including the time to restore.

</details>

---

### 20. EFS files become rarely accessed after a period but must stay in the file system. What can reduce storage cost?

- **A.** Move them into Lambda memory
- **B.** Add more mount targets
- **C.** EFS lifecycle management to lower-cost storage classes
- **D.** Delete files after one day

<details>
<summary>Answer</summary>

**C. EFS lifecycle management to lower-cost storage classes**

Include access charges and access patterns when estimating savings.

</details>

---

### 21. EBS volumes remain **unattached** after test instances are removed. What's the right cost-saving first step?

- **A.** Confirm whether the data is needed, back it up if required, then delete unused volumes
- **B.** Delete every snapshot and volume immediately
- **C.** Assume unattached volumes are free
- **D.** Attach each one to a larger idle instance

<details>
<summary>Answer</summary>

**A. Confirm whether the data is needed, back it up if required, then delete unused volumes**

Unattached volumes can still cost money. Check before deleting data.

</details>

---

### 22. A global audience repeatedly downloads cacheable files from an origin. Which service can reduce origin requests and may reduce delivery cost?

- **A.** AWS Transit Gateway
- **B.** AWS Config
- **C.** Amazon CloudFront
- **D.** AWS Direct Connect for each viewer

<details>
<summary>Answer</summary>

**C. Amazon CloudFront**

Caching helps when content can be reused. Compare delivery and request pricing for the traffic pattern.

</details>

---

### 23. In AWS consolidated billing, a member account shouldn't receive or share Reserved Instance and Savings Plan discount benefits. What can the management account do?

- **A.** Change that account's discount-sharing setting
- **B.** Change the account's S3 storage class
- **C.** Remove all IAM roles in the account
- **D.** Create a stack policy

<details>
<summary>Answer</summary>

**A. Change that account's discount-sharing setting**

Turning off sharing can raise the organization's bill, so check the effect first.

</details>

---

### 24. A company wants Cost Explorer to help choose a Savings Plan commitment based on past usage. What should it review?

- **A.** IAM credential reports
- **B.** Savings Plans purchase recommendations
- **C.** CloudFormation drift results
- **D.** Route 53 query logs

<details>
<summary>Answer</summary>

**B. Savings Plans purchase recommendations**

Treat recommendations as estimates and compare them with expected future usage before committing.

</details>
