# Quick Traps: True or False

Common mix-ups. Decide true or false and say why, then flip the card.

72 cards.

### 1. True or false? Direct Connect is encrypted by default.

<details>
<summary>Answer</summary>

**False.**

Use appropriate encryption, such as VPN or supported MACsec.

</details>

---

### 2. True or false? A cost allocation tag backfill can update up to 12 months of earlier billing data.

<details>
<summary>Answer</summary>

**True.**

It can't invent tags that resources didn't have at the time.

</details>

---

### 3. True or false? DynamoDB global tables can accept writes in more than one Region.

<details>
<summary>Answer</summary>

**True.**

Consider the consistency mode and how conflicts are handled.

</details>

---

### 4. True or false? An Auto Scaling group can replace unhealthy instances.

<details>
<summary>Answer</summary>

**True.**

Configure the relevant health checks; add load balancer checks when application health matters.

</details>

---

### 5. True or false? A public IP alone makes an instance reachable from the internet.

<details>
<summary>Answer</summary>

**False.**

It also needs appropriate routing and traffic rules, and a listening service.

</details>

---

### 6. True or false? A Network Load Balancer can provide static IP addresses.

<details>
<summary>Answer</summary>

**True.**

This is a common reason to choose it.

</details>

---

### 7. True or false? CloudFormation drift detection automatically fixes changes.

<details>
<summary>Answer</summary>

**False.**

It reports differences; it doesn't fix them.

</details>

---

### 8. True or false? DynamoDB TTL deletes every item at the exact expiry second.

<details>
<summary>Answer</summary>

**False.**

Expiry deletion is not instantaneous.

</details>

---

### 9. True or false? A role's permissions policy alone says who may assume it.

<details>
<summary>Answer</summary>

**False.**

The role's **trust policy** names who is trusted.

</details>

---

### 10. True or false? An SCP can restrict the root user of a member account.

<details>
<summary>Answer</summary>

**True.**

It doesn't restrict the organization's management account.

</details>

---

### 11. True or false? SCPs restrict users in the organization's management account.

<details>
<summary>Answer</summary>

**False.**

They don't restrict that account.

</details>

---

### 12. True or false? AWS Budgets updates immediately after every charge.

<details>
<summary>Answer</summary>

**False.**

Budget information is **not real time**.

</details>

---

### 13. True or false? An explicit deny can be overridden by an administrator policy.

<details>
<summary>Answer</summary>

**False.**

An applicable **explicit deny wins**.

</details>

---

### 14. True or false? A CNAME can be created at example.com's zone apex.

<details>
<summary>Answer</summary>

**False.**

Use a Route 53 **alias** record for supported targets.

</details>

---

### 15. True or false? A DynamoDB global secondary index can be added after the table is created.

<details>
<summary>Answer</summary>

**True.**

An LSI, by contrast, must be created with the table.

</details>

---

### 16. True or false? DAX is a general-purpose cache for any database.

<details>
<summary>Answer</summary>

**False.**

DAX is designed for **DynamoDB**.

</details>

---

### 17. True or false? Two different services reading one SQS queue both normally get a copy of every message.

<details>
<summary>Answer</summary>

**False.**

They compete for messages. Use **SNS to separate queues** when each needs its own copy.

</details>

---

### 18. True or false? Restoring an RDS automated backup overwrites the original database.

<details>
<summary>Answer</summary>

**False.**

It creates a **new** database.

</details>

---

### 19. True or false? A classic RDS Multi-AZ standby handles reporting reads.

<details>
<summary>Answer</summary>

**False.**

Use a **read replica**. Multi-AZ DB clusters differ and have readable standbys.

</details>

---

### 20. True or false? Route 53 forwards every application request through DNS servers.

<details>
<summary>Answer</summary>

**False.**

DNS returns name answers; the client then connects to the destination.

</details>

---

### 21. True or false? A subnet can span multiple Availability Zones.

<details>
<summary>Answer</summary>

**False.**

Each subnet is in **one AZ**.

</details>

---

### 22. True or false? PrivateLink can expose a service even when the consumer and provider VPC addresses overlap.

<details>
<summary>Answer</summary>

**True.**

It exposes a service without joining the two networks.

</details>

---

### 23. True or false? S3 Glacier Instant Retrieval requires hours to restore an object.

<details>
<summary>Answer</summary>

**False.**

It provides millisecond retrieval. Flexible Retrieval and Deep Archive require restoration.

</details>

---

### 24. True or false? A DynamoDB LSI can be added after the table is created.

<details>
<summary>Answer</summary>

**False.**

Create LSIs with the table. GSIs can be added later.

</details>

---

### 25. True or false? EBS volumes can attach directly across Availability Zones.

<details>
<summary>Answer</summary>

**False.**

A volume stays in one AZ. Use a snapshot to create a volume elsewhere.

</details>

---

### 26. True or false? Attaching a VPC to a Transit Gateway guarantees it can reach every network.

<details>
<summary>Answer</summary>

**False.**

Routes and security rules must allow the traffic and its return.

</details>

---

### 27. True or false? EFS is the usual choice for Windows SMB file shares.

<details>
<summary>Answer</summary>

**False.**

Think **FSx for Windows File Server**.

</details>

---

### 28. True or false? RDS read replicas replicate synchronously.

<details>
<summary>Answer</summary>

**False.**

Standard read replica replication is **asynchronous**, so reads can lag.

</details>

---

### 29. True or false? A stopped EC2 instance keeps what was in memory.

<details>
<summary>Answer</summary>

**False.**

Ordinary **stop** loses memory. Supported **hibernation** saves and restores it.

</details>

---

### 30. True or false? Fargate supports GPUs.

<details>
<summary>Answer</summary>

**False.**

Use supported GPU EC2 capacity with ECS or EKS.

</details>

---

### 31. True or false? A Standard Step Functions workflow can run much longer than an Express workflow.

<details>
<summary>Answer</summary>

**True.**

Standard supports up to **1 year**; Express up to **5 minutes**.

</details>

---

### 32. True or false? Global Accelerator provides static IP addresses as entry points to your application.

<details>
<summary>Answer</summary>

**True.**

It routes traffic from those entry points to your application endpoints.

</details>

---

### 33. True or false? A Savings Plan by itself reserves EC2 capacity.

<details>
<summary>Answer</summary>

**False.**

It provides discounted pricing for a spend commitment. Capacity reservation is separate.

</details>

---

### 34. True or false? An RDS read replica can be promoted to a standalone database.

<details>
<summary>Answer</summary>

**True.**

Promotion breaks replication from its former source.

</details>

---

### 35. True or false? KMS and CloudHSM always meet exactly the same management requirement.

<details>
<summary>Answer</summary>

**False.**

CloudHSM provides single-tenant hardware with different customer control and responsibilities.

</details>

---

### 36. True or false? An SCP grants permissions to IAM users.

<details>
<summary>Answer</summary>

**False.**

It sets a **limit**; it grants nothing.

</details>

---

### 37. True or false? A longer SQS visibility timeout guarantees a standard queue never delivers duplicates.

<details>
<summary>Answer</summary>

**False.**

It helps when processing is slow, but consumers should still be **safe to retry**.

</details>

---

### 38. True or false? An EBS snapshot can be used to create a volume in another Availability Zone.

<details>
<summary>Answer</summary>

**True.**

This is the usual way to move a volume's data between zones.

</details>

---

### 39. True or false? VPC peering is transitive.

<details>
<summary>Answer</summary>

**False.**

A↔B and B↔C does **not** automatically give A↔C.

</details>

---

### 40. True or false? SNS can send one message to several SQS queues.

<details>
<summary>Answer</summary>

**True.**

This is the fan-out pattern; each queue receives its own copy.

</details>

---

### 41. True or false? An IAM group can't be named as a Principal in a policy.

<details>
<summary>Answer</summary>

**True.**

Groups organize users and receive identity-based policies.

</details>

---

### 42. True or false? Instance store is a safe place for the only copy of important data.

<details>
<summary>Answer</summary>

**False.**

It's **temporary** host storage.

</details>

---

### 43. True or false? A volume using st1 or sc1 can't be used as a boot volume.

<details>
<summary>Answer</summary>

**True.**

Both are hard-disk types for sequential data.

</details>

---

### 44. True or false? The cheapest answer is correct even if it misses the recovery target.

<details>
<summary>Answer</summary>

**False.**

First meet **every requirement**, then compare cost.

</details>

---

### 45. True or false? Spot is a good fit for any critical task because it's discounted.

<details>
<summary>Answer</summary>

**False.**

Spot capacity can be interrupted. The workload must handle that.

</details>

---

### 46. True or false? Lambda provisioned concurrency and reserved concurrency do the same job.

<details>
<summary>Answer</summary>

**False.**

**Provisioned** pre-initializes environments. **Reserved** sets aside and caps concurrency.

</details>

---

### 47. True or false? Network ACLs automatically allow return traffic.

<details>
<summary>Answer</summary>

**False.**

They are **stateless**, so check both directions.

</details>

---

### 48. True or false? Multi-AZ alone is a multi-Region disaster recovery plan.

<details>
<summary>Answer</summary>

**False.**

Multiple AZs are still within one Region.

</details>

---

### 49. True or false? A Lambda function gets more CPU when you give it more memory.

<details>
<summary>Answer</summary>

**True.**

CPU is allocated in proportion to memory.

</details>

---

### 50. True or false? ECS on EC2 means AWS manages all the servers for you.

<details>
<summary>Answer</summary>

**False.**

You still manage the EC2 container capacity. Fargate removes that server work.

</details>

---

### 51. True or false? Within one account, either an identity or resource allow can generally grant access.

<details>
<summary>Answer</summary>

**True.**

Subject to denies, limits and special cases such as KMS and role trust policies.

</details>

---

### 52. True or false? You can export the private key of any ACM public certificate, however it was created.

<details>
<summary>Answer</summary>

**False.**

To export, request an **exportable** certificate (paid). ACM public certificates created before **17 June 2025** can't be exported.

</details>

---

### 53. True or false? CloudTrail can help show who made an AWS API call.

<details>
<summary>Answer</summary>

**True.**

Check that the relevant events are recorded and retained.

</details>

---

### 54. True or false? S3 One Zone-IA is suitable for the only copy of irreplaceable data.

<details>
<summary>Answer</summary>

**False.**

It uses one AZ. Choose it for suitable recreatable or separately protected data.

</details>

---

### 55. True or false? EC2 On-Demand pricing needs no long-term commitment.

<details>
<summary>Answer</summary>

**True.**

It suits short or unpredictable work that can't be interrupted.

</details>

---

### 56. True or false? EBS Multi-Attach makes an ordinary file system safe for simultaneous writes.

<details>
<summary>Answer</summary>

**False.**

The software must coordinate access, such as with a cluster-aware file system.

</details>

---

### 57. True or false? S3 replication is a complete substitute for backup.

<details>
<summary>Answer</summary>

**False.**

Replication can carry changes or mistakes and has rules about what it copies. Keep recovery versions or backups.

</details>

---

### 58. True or false? S3 is the same as an EBS disk attached to a server.

<details>
<summary>Answer</summary>

**False.**

S3 is **object storage**; EBS is **block storage**.

</details>

---

### 59. True or false? AWS WAF can be attached to a CloudFront distribution.

<details>
<summary>Answer</summary>

**True.**

It filters web requests with rules.

</details>

---

### 60. True or false? Security groups support explicit deny rules.

<details>
<summary>Answer</summary>

**False.**

They are **allow-only**. Network ACLs support deny rules.

</details>

---

### 61. True or false? Pilot light and warm standby are the same.

<details>
<summary>Answer</summary>

**False.**

Warm standby can already serve at reduced capacity; pilot light needs more action.

</details>

---

### 62. True or false? Kinesis keeps ordering across every shard as one sequence.

<details>
<summary>Answer</summary>

**False.**

Ordering applies within a shard.

</details>

---

### 63. True or false? A DynamoDB GSI supports strongly consistent reads.

<details>
<summary>Answer</summary>

**False.**

GSI reads are **eventually consistent**.

</details>

---

### 64. True or false? A cluster placement group is mainly for spreading instances across failure points.

<details>
<summary>Answer</summary>

**False.**

It puts them **close together** for network performance. Use spread or partition for separation.

</details>

---

### 65. True or false? CloudWatch is the main service for finding who made an AWS API call.

<details>
<summary>Answer</summary>

**False.**

Use **CloudTrail**.

</details>

---

### 66. True or false? New objects uploaded to S3 are encrypted by default.

<details>
<summary>Answer</summary>

**True.**

The default is **SSE-S3** unless another encryption setting applies.

</details>

---

### 67. True or false? Tagging a resource automatically activates that key for cost allocation reports.

<details>
<summary>Answer</summary>

**False.**

Activate the **cost allocation tag** in Billing.

</details>

---

### 68. True or false? Macie scans EC2 software for vulnerabilities.

<details>
<summary>Answer</summary>

**False.**

That's **Inspector**. Macie finds sensitive data in S3.

</details>

---

### 69. True or false? AWS Artifact checks whether your resources are compliant.

<details>
<summary>Answer</summary>

**False.**

It provides AWS compliance documents and agreements. Config can evaluate your resource settings.

</details>

---

### 70. True or false? A gateway VPC endpoint can provide private access to S3 from a VPC in the same Region.

<details>
<summary>Answer</summary>

**True.**

Gateway endpoints support **S3 and DynamoDB** through route tables.

</details>

---

### 71. True or false? A CloudFormation stack policy prevents deleting the entire stack.

<details>
<summary>Answer</summary>

**False.**

Use **termination protection** against stack deletion.

</details>

---

### 72. True or false? A CloudFormation change set lets you preview proposed changes before applying them.

<details>
<summary>Answer</summary>

**True.**

Review it before executing the change.

</details>
