# SAA-C03 Flashcards: Resilient Architectures

Scenario practice for this exam area. Some cards have **two** correct answers.

32 cards. Click **Answer** to reveal each one.

### 1. A recovery Region already runs a **smaller working copy** of the application that can serve requests immediately, then scale up. Which strategy is this?

- **A.** Warm standby
- **B.** Pilot light
- **C.** Backup and restore
- **D.** Multi-site active/active with all locations serving users

<details>
<summary>Answer</summary>

**A. Warm standby**

⚠️ **Trap:** **Pilot light** needs more action before it can serve requests.

</details>

---

### 2. Data is continuously replicated to a recovery Region. Application servers will be created only during a disaster. Which strategy is this?

- **A.** Pilot light
- **B.** Multi-site active/active
- **C.** Backup and restore only
- **D.** Warm standby

<details>
<summary>Answer</summary>

**A. Pilot light**

The critical data and core setup are ready, but the application can't yet serve requests.

</details>

---

### 3. A second Region runs at **full capacity**, but receives user traffic only when the primary fails. What is this?

- **A.** Active/active
- **B.** Backup and restore
- **C.** Pilot light
- **D.** Hot standby, also called active/passive

<details>
<summary>Answer</summary>

**D. Hot standby, also called active/passive**

⚠️ **Trap:** In **active/active**, every deployed location serves traffic.

</details>

---

### 4. An active/active application replicates every database change between Regions. What else is most important for recovering from **accidental deletion or corrupted data**?

- **A.** Faster replication
- **B.** Point-in-time backups or earlier data versions
- **C.** A shorter DNS TTL
- **D.** More web servers in each Region

<details>
<summary>Answer</summary>

**B. Point-in-time backups or earlier data versions**

⚠️ **Trap:** Replication can copy the damage too. Multiple live Regions don't guarantee zero data loss.

</details>

---

### 5. A healthy Aurora Global Database needs a **planned** change of primary Region with no data loss. Which operation fits?

- **A.** Restore yesterday's snapshot
- **B.** Unplanned failover that allows data loss
- **C.** Switchover
- **D.** Delete the primary and promote any copy

<details>
<summary>Answer</summary>

**C. Switchover**

⚠️ **Trap:** A planned **switchover** synchronizes before changing roles. An unplanned **failover** can lose recent writes.

</details>

---

### 6. A DynamoDB application needs **RPO zero between Regions**. Which feature is designed for this, subject to its restrictions?

- **A.** A daily export to S3
- **B.** Global tables with multi-Region strong consistency
- **C.** Global tables with the default eventual consistency
- **D.** DynamoDB Streams alone

<details>
<summary>Answer</summary>

**B. Global tables with multi-Region strong consistency**

⚠️ **Trap:** The default multi-Region mode replicates asynchronously. The consistency mode can't be changed after creation.

</details>

---

### 7. A business needs an SLA for replicating nearly all eligible new S3 objects to another bucket within **15 minutes**. What should it enable?

- **A.** S3 Transfer Acceleration
- **B.** An S3 lifecycle transition
- **C.** S3 Versioning alone
- **D.** S3 Replication Time Control

<details>
<summary>Answer</summary>

**D. S3 Replication Time Control**

S3 RTC's SLA covers 99.9% within 15 minutes, with stated conditions. Replication still isn't synchronous.

</details>

---

### 8. With S3 replication on, someone permanently deletes a specific **object version ID** from the source. What happens to that replicated version?

- **A.** The version deletion isn't replicated
- **B.** The destination bucket is deleted
- **C.** It's moved to Glacier in the destination
- **D.** It's always deleted immediately in the destination

<details>
<summary>Answer</summary>

**A. The version deletion isn't replicated**

S3 doesn't replicate deletion of a specific version ID. Replication still isn't a complete backup plan.

</details>

---

### 9. Route 53 failover is set to send new DNS answers to a standby Region. Which TWO tasks might still need separate configuration? (Choose TWO.)

- **A.** Checking the configured health check
- **B.** Replicating and promoting the database
- **C.** Preparing application capacity in the standby Region
- **D.** Returning a different DNS answer when the configured health check fails
- **E.** Using a failover routing record

<details>
<summary>Answer</summary>

**B and C**

Route 53 redirects DNS. It doesn't copy databases, promote them or build the application.

</details>

---

### 10. You need to prevent someone from **deleting a whole CloudFormation stack** by mistake. What should you turn on?

- **A.** A stack policy alone
- **B.** A change set
- **C.** Termination protection
- **D.** Drift detection

<details>
<summary>Answer</summary>

**C. Termination protection**

⚠️ **Trap:** A **stack policy** protects against stack-update actions, not deletion of the whole stack.

</details>

---

### 11. A CloudFormation update must be prevented from accidentally **replacing a production database**. What directly protects the resource during stack updates?

- **A.** Drift detection
- **B.** Termination protection
- **C.** A stack export
- **D.** A stack policy

<details>
<summary>Answer</summary>

**D. A stack policy**

After a stack policy is set, updates must be allowed by it. It doesn't stop direct changes made outside CloudFormation.

</details>

---

### 12. If a CloudFormation update replaces a resource, the old physical resource must be **kept**. What should you set?

- **A.** `Fn::ImportValue`
- **B.** `UpdateReplacePolicy: Retain`
- **C.** Stack termination protection
- **D.** `DeletionPolicy: Delete`

<details>
<summary>Answer</summary>

**B. `UpdateReplacePolicy: Retain`**

⚠️ **Trap:** `UpdateReplacePolicy` covers replacement during updates. `DeletionPolicy` covers deletion or removal of the resource.

</details>

---

### 13. CloudFormation should wait until software setup on new EC2 instances **reports success** before treating them as created. What fits?

- **A.** A CreationPolicy with `cfn-signal`
- **B.** A Mapping
- **C.** Drift detection
- **D.** A stack export

<details>
<summary>Answer</summary>

**A. A CreationPolicy with `cfn-signal`**

A failure signal or timeout makes creation fail.

</details>

---

### 14. Someone manually changed a CloudFormation resource. What does **drift detection** do?

- **A.** Checks every default property of every resource
- **B.** Prevents all future console changes
- **C.** Reports supported differences from explicitly set values
- **D.** Automatically restores every manual change

<details>
<summary>Answer</summary>

**C. Reports supported differences from explicitly set values**

⚠️ **Trap:** Drift detection **finds** differences; it doesn't fix them. Some resources and properties aren't checked.

</details>

---

### 15. Which is the **only required** section of a CloudFormation template?

- **A.** `Parameters`
- **B.** `Mappings`
- **C.** `Outputs`
- **D.** `Resources`

<details>
<summary>Answer</summary>

**D. `Resources`**

`Resources` describes what CloudFormation creates. The other listed sections are optional.

</details>

---

### 16. Stack B imports an exported VPC ID from Stack A using `Fn::ImportValue`. What happens if you try to delete Stack A while the import remains?

- **A.** Stack B is deleted automatically
- **B.** CloudFormation prevents the deletion
- **C.** The import becomes a new VPC
- **D.** The export moves to Stack B

<details>
<summary>Answer</summary>

**B. CloudFormation prevents the deletion**

Remove the imports before deleting the exporting stack or changing the exported value.

</details>

---

### 17. In the usual default stack-creation mode, a required resource fails to create. What does CloudFormation normally do?

- **A.** Waits indefinitely for a manual fix
- **B.** Ignores the failure and marks the stack complete
- **C.** Rolls the stack back, subject to retention settings
- **D.** Deletes the AWS account

<details>
<summary>Answer</summary>

**C. Rolls the stack back, subject to retention settings**

You can choose to keep successful resources for troubleshooting. Newer express mode has different rollback defaults.

</details>

---

### 18. Several equal-cost VPN connections end on a Transit Gateway, and you want **ECMP** to spread traffic across them. What routing is required?

- **A.** Dynamic routing with BGP
- **B.** Static routing only
- **C.** DNS weighted routing
- **D.** An internet gateway route

<details>
<summary>Answer</summary>

**A. Dynamic routing with BGP**

⚠️ **Trap:** Extra VPN connections alone aren't enough. Static VPN routing doesn't support ECMP here.

</details>

---

### 19. A VPC is attached to a Transit Gateway, but its instances can't reach another attached network. Which TWO should you check? (Choose TWO.)

- **A.** A CloudFront distribution connects the VPCs
- **B.** Subnet route tables have routes toward the Transit Gateway
- **C.** Both VPCs use the same internet gateway
- **D.** Transit Gateway route tables allow the path and return path
- **E.** The instances have the same IAM role

<details>
<summary>Answer</summary>

**B and D**

⚠️ **Trap:** **Attaching a VPC alone isn't enough.** Also check security groups and network ACLs.

</details>

---

### 20. How are routes configured across a **Transit Gateway peering attachment**?

- **A.** Automatically with BGP
- **B.** With VPC security groups
- **C.** With Route 53 failover records
- **D.** With static routes

<details>
<summary>Answer</summary>

**D. With static routes**

Transit Gateway peering can connect gateways in the same or different Regions and uses static routes.

</details>

---

### 21. Applications in attached VPCs need **IP multicast**. What should you set up?

- **A.** VPC peering with multicast turned on
- **B.** A Transit Gateway with multicast support enabled when it's created
- **C.** A NAT gateway
- **D.** A Network Load Balancer

<details>
<summary>Answer</summary>

**B. A Transit Gateway with multicast support enabled when it's created**

Transit Gateway can route multicast between subnets of attached VPCs.

</details>

---

### 22. One order event must reach billing and shipping. Each service must keep its own copy and process it at its own speed during temporary outages. Which design fits best?

- **A.** SNS fan-out to a separate SQS queue for each service
- **B.** One SQS queue shared by both services
- **C.** An ALB that picks one service
- **D.** SNS directly to both services without queues

<details>
<summary>Answer</summary>

**A. SNS fan-out to a separate SQS queue for each service**

⚠️ **Trap:** Two consumer types sharing **one queue** compete for messages. Separate queues give each its own copy; configure retention and failure handling.

</details>

---

### 23. ECS workers process an SQS queue. Which custom scaling measure best relates the **waiting work** to the number of running workers?

- **A.** Number of IAM users
- **B.** Total messages ever sent
- **C.** Visible messages divided by running tasks
- **D.** CloudFront cache hits

<details>
<summary>Answer</summary>

**C. Visible messages divided by running tasks**

This is **backlog per task**. Protect busy tasks from scale-in when needed.

</details>

---

### 24. Which workload best fits **Fargate Spot** for ECS?

- **A.** A job that can't restart or save progress
- **B.** A single critical task that must never stop
- **C.** An EKS Pod on Fargate
- **D.** Fault-tolerant jobs that can safely handle interruption

<details>
<summary>Answer</summary>

**D. Fault-tolerant jobs that can safely handle interruption**

⚠️ **Trap:** Fargate Spot gives an interruption warning, but doesn't guarantee continuing capacity. EKS Fargate doesn't support it.

</details>

---

### 25. A Beanstalk web app creates long-running background jobs. What's the best way to separate them from web requests?

- **A.** Run both jobs on one web server with no queue
- **B.** Keep the browser connection open until each job ends
- **C.** Send jobs to SQS for a worker environment
- **D.** Store jobs only in DNS records

<details>
<summary>Answer</summary>

**C. Send jobs to SQS for a worker environment**

The worker environment processes jobs from the queue separately from web requests.

</details>

---

### 26. A relational database needs automatic failover **and readable standby instances**. Which RDS deployment fits?

- **A.** Automated backups only
- **B.** A Multi-AZ DB cluster
- **C.** A single-AZ DB instance
- **D.** A classic Multi-AZ DB instance deployment

<details>
<summary>Answer</summary>

**B. A Multi-AZ DB cluster**

⚠️ **Trap:** The classic Multi-AZ **DB instance** standby serves no reads. A Multi-AZ **DB cluster** has readable standbys. Check engine support.

</details>

---

### 27. A workload needs temporary, very fast FSx for Lustre storage and can recreate its data after a storage failure. Which deployment type fits?

- **A.** Scratch
- **B.** Persistent for long-term critical data
- **C.** FSx for Windows Multi-AZ
- **D.** EFS One Zone Archive

<details>
<summary>Answer</summary>

**A. Scratch**

**Scratch** data isn't replicated. Choose persistent storage for longer-term data that needs it.

</details>

---

### 28. You need an EBS volume's data in a **different Availability Zone**. What's the usual method?

- **A.** Change its Availability Zone setting
- **B.** Attach the volume directly across zones
- **C.** Turn on Multi-Attach across zones
- **D.** Create a snapshot, then create a volume in the other zone

<details>
<summary>Answer</summary>

**D. Create a snapshot, then create a volume in the other zone**

EBS volumes belong to one Availability Zone. Multi-Attach doesn't cross zones.

</details>

---

### 29. SQS messages are processed twice because a consumer takes longer than the **visibility timeout**. What should you change?

- **A.** Turn off message retention
- **B.** Reduce the visibility timeout
- **C.** Increase or extend the visibility timeout, and make processing safe to repeat
- **D.** Replace the queue with a DNS record

<details>
<summary>Answer</summary>

**C. Increase or extend the visibility timeout, and make processing safe to repeat**

⚠️ **Trap:** A longer timeout helps this cause, but standard queues can still deliver a message more than once.

</details>

---

### 30. EC2 instances fail an ALB health check although EC2 reports them healthy. The Auto Scaling group should replace them. What should you enable?

- **A.** Elastic Load Balancing health checks on the Auto Scaling group
- **B.** A larger cooldown only
- **C.** Termination protection on each instance
- **D.** Detailed billing reports

<details>
<summary>Answer</summary>

**A. Elastic Load Balancing health checks on the Auto Scaling group**

⚠️ **Trap:** EC2 status checks alone may not see that the application is broken.

</details>

---

### 31. A session store needs an in-memory cache with automatic failover across Availability Zones. Which choice fits best?

- **A.** One self-designed Memcached node
- **B.** ElastiCache for Valkey or Redis OSS with Multi-AZ failover
- **C.** CloudFront alone
- **D.** An instance-store volume on one server

<details>
<summary>Answer</summary>

**B. ElastiCache for Valkey or Redis OSS with Multi-AZ failover**

Use replication and automatic failover. A cache with one copy has a single point of failure.

</details>

---

### 32. An Aurora cluster needs faster recovery if its writer fails. What should you add in another Availability Zone?

- **A.** A second NAT gateway only
- **B.** An S3 lifecycle rule
- **C.** An Aurora Replica
- **D.** A manual snapshot only

<details>
<summary>Answer</summary>

**C. An Aurora Replica**

Aurora can promote an existing replica. Without one, it must create a replacement writer.

</details>
