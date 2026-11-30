# SAA-C03 Flashcards: High-Performing Architectures

Scenario practice for this exam area. Some cards have **two** correct answers.

28 cards. Pick your answer, then check it.

### 1. An HPC workload needs a fast shared file system that can process data linked from an S3 bucket. Which service fits best?

- **A.** Amazon FSx for Lustre
- **B.** S3 Glacier Deep Archive
- **C.** Amazon FSx for Windows File Server
- **D.** Amazon EBS gp3 shared across all zones

<details>
<summary>Answer</summary>

**A. Amazon FSx for Lustre**

Lustre is the strong clue for HPC or machine-learning processing of S3-linked data.

</details>

---

### 2. A company is moving workloads that use **ZFS** and wants managed ZFS snapshots and clones. Which should it choose?

- **A.** Amazon FSx for Windows File Server
- **B.** Amazon FSx for Lustre
- **C.** Amazon EFS
- **D.** Amazon FSx for OpenZFS

<details>
<summary>Answer</summary>

**D. Amazon FSx for OpenZFS**

⚠️ **Trap:** A general Linux NFS clue might suggest EFS, but the **ZFS requirement** points to OpenZFS.

</details>

---

### 3. Many ECS tasks across Availability Zones need to read and write the **same persistent files** using a mature shared file system. Which is the usual choice?

- **A.** Each task's temporary storage
- **B.** Amazon EFS
- **C.** An ECR repository
- **D.** A separate EBS volume per task

<details>
<summary>Answer</summary>

**B. Amazon EFS**

EFS provides shared files. ECS also has newer storage options, so read for any special requirements.

</details>

---

### 4. An EKS Pod on **Fargate** needs persistent storage. Which can it use?

- **A.** A host machine's instance store
- **B.** Amazon EFS
- **C.** Amazon EBS
- **D.** A GPU attached directly to the Pod

<details>
<summary>Answer</summary>

**B. Amazon EFS**

⚠️ **Trap:** EBS volumes can't be mounted to EKS Fargate Pods.

</details>

---

### 5. A job needs **45 minutes** and runs in a container. You want managed batch scheduling. Which should you choose?

- **A.** One on-demand Lambda invocation
- **B.** CloudFront Functions
- **C.** API Gateway
- **D.** AWS Batch

<details>
<summary>Answer</summary>

**D. AWS Batch**

⚠️ **Trap:** The standard on-demand Lambda maximum became **30 minutes on November 19, 2026**. Exam material may still say 15; either way, this job is too long for that invocation.

</details>

---

### 6. A CPU-heavy Lambda function is slow but isn't waiting on another service. What setting should you test increasing to give it more CPU?

- **A.** The deployment package's retention
- **B.** The number of environment variables
- **C.** Memory
- **D.** The log retention period

<details>
<summary>Answer</summary>

**C. Memory**

Lambda allocates CPU in proportion to memory. Test whether the extra capacity improves speed enough.

</details>

---

### 7. A DNS service should send each user to the AWS Region that is expected to give **lower latency**. Which Route 53 policy fits?

- **A.** Latency-based routing
- **B.** Simple routing with one value
- **C.** Failover routing only
- **D.** Weighted routing with all weight in one Region

<details>
<summary>Answer</summary>

**A. Latency-based routing**

Latency routing isn't the same as choosing the geographically closest Region.

</details>

---

### 8. During a gradual release, send about 5% of DNS answers to a new endpoint and the rest to the old one. Which Route 53 policy fits?

- **A.** Multivalue answer routing
- **B.** Geolocation routing
- **C.** Failover routing
- **D.** Weighted routing

<details>
<summary>Answer</summary>

**D. Weighted routing**

⚠️ **Trap:** Weights set each record's share of Route 53's **DNS answers**. DNS isn't a per-request traffic splitter.

</details>

---

### 9. **On-premises** systems need to resolve private DNS names in AWS. Which Route 53 VPC Resolver component do you need?

- **A.** A CloudFront origin
- **B.** An outbound endpoint
- **C.** An inbound endpoint
- **D.** A NAT gateway

<details>
<summary>Answer</summary>

**C. An inbound endpoint**

⚠️ **Trap:** Think from the VPC's point of view: queries coming **into** AWS use an inbound endpoint.

</details>

---

### 10. EC2 instances need to resolve names hosted by an **on-premises DNS server**. Which Route 53 VPC Resolver setup fits?

- **A.** An outbound endpoint with forwarding rules
- **B.** A public hosted zone
- **C.** An egress-only internet gateway
- **D.** An inbound endpoint alone

<details>
<summary>Answer</summary>

**A. An outbound endpoint with forwarding rules**

Queries going **out** of the VPC use an outbound endpoint and rules that say where to send them.

</details>

---

### 11. Users far from an S3 bucket's Region need faster long-distance uploads directly to that bucket. Which feature should you test?

- **A.** S3 Requester Pays
- **B.** S3 Transfer Acceleration
- **C.** S3 Replication Time Control
- **D.** S3 Object Lock

<details>
<summary>Answer</summary>

**B. S3 Transfer Acceleration**

Transfer Acceleration uses AWS edge locations for long-distance transfers. How much it helps depends on factors such as bandwidth and distance.

</details>

---

### 12. A large S3 upload should send pieces in parallel and retry a failed piece without resending the whole object. What should it use?

- **A.** Multipart upload
- **B.** S3 Inventory
- **C.** Byte-range downloads
- **D.** A lifecycle rule

<details>
<summary>Answer</summary>

**A. Multipart upload**

Multipart upload improves large uploads. Byte-range requests are for retrieving parts of an object.

</details>

---

### 13. A client wants to retrieve only a file's header from a very large S3 object. What should it request?

- **A.** Cross-Region replication
- **B.** A byte range
- **C.** A multipart upload
- **D.** An object tag

<details>
<summary>Answer</summary>

**B. A byte range**

A ranged GET retrieves only the requested part.

</details>

---

### 14. Reporting queries slow an RDS database's writer. The reports can tolerate slightly delayed data. What should you add?

- **A.** A second IAM database user
- **B.** More automated backups
- **C.** A classic Multi-AZ standby for reads
- **D.** A read replica for the reports

<details>
<summary>Answer</summary>

**D. A read replica for the reports**

⚠️ **Trap:** A read replica can take read traffic. A classic Multi-AZ standby cannot.

</details>

---

### 15. An Aurora application needs to send a particular class of reporting reads only to **selected larger replicas**. What fits?

- **A.** The cluster writer endpoint
- **B.** An S3 website endpoint
- **C.** A custom endpoint
- **D.** Any single instance's backup

<details>
<summary>Answer</summary>

**C. A custom endpoint**

A custom endpoint can group selected database instances for a workload.

</details>

---

### 16. A large distributed system needs groups of EC2 instances separated onto different racks so one hardware failure affects only its group. Which placement strategy fits?

- **A.** Cluster placement group
- **B.** One Auto Scaling warm pool
- **C.** Dedicated Instances only
- **D.** Partition placement group

<details>
<summary>Answer</summary>

**D. Partition placement group**

Partition placement groups suit distributed systems such as HDFS, Cassandra and Kafka.

</details>

---

### 17. A database needs persistent block storage with demanding, consistent IOPS beyond what its general-purpose volume provides. Which EBS family is designed for this?

- **A.** S3 One Zone-IA
- **B.** Provisioned IOPS SSD, such as io2
- **C.** Cold HDD sc1
- **D.** Throughput Optimized HDD st1

<details>
<summary>Answer</summary>

**B. Provisioned IOPS SSD, such as io2**

HDD types favor sequential throughput; S3 isn't a block volume. Also check what the EC2 instance can support.

</details>

---

### 18. A cache needs very fast **temporary** local storage. Losing it when the instance stops is acceptable. Which choice fits?

- **A.** EC2 instance store on a supported instance type
- **B.** An ECR repository
- **C.** S3 Glacier Flexible Retrieval
- **D.** EBS snapshot storage

<details>
<summary>Answer</summary>

**A. EC2 instance store on a supported instance type**

⚠️ **Trap:** Instance store data is temporary. Don't use it as the only copy of data you need to keep.

</details>

---

### 19. Several consumers of the same Kinesis data stream each need dedicated read throughput. Which feature should you use?

- **A.** Long polling in SQS
- **B.** A single shared consumer
- **C.** Enhanced fan-out
- **D.** S3 Transfer Acceleration

<details>
<summary>Answer</summary>

**C. Enhanced fan-out**

Enhanced fan-out gives registered consumers their own read throughput per shard.

</details>

---

### 20. A Kinesis stream has one overloaded shard because nearly every record uses the same partition key. What addresses the cause?

- **A.** Increase CloudFront caching
- **B.** Move IAM users to another group
- **C.** Use one even less varied key
- **D.** Choose partition keys that spread records more evenly

<details>
<summary>Answer</summary>

**D. Choose partition keys that spread records more evenly**

⚠️ **Trap:** Adding capacity doesn't split records for one identical partition key across shards. Check any ordering requirements before changing keys.

</details>

---

### 21. Athena repeatedly scans large text files, but queries usually need only a few columns and recent dates. Which TWO changes can reduce data scanned? (Choose TWO.)

- **A.** Partition by date and filter on that partition
- **B.** Copy every column into another text file
- **C.** Increase the number of Athena users
- **D.** Put all dates into one uncompressed file
- **E.** Convert data to a columnar format such as Parquet

<details>
<summary>Answer</summary>

**A and E**

Reading less data can improve query speed and reduce scan charges.

</details>

---

### 22. On an EMR cluster, which node role is often a good place for interruptible Spot capacity that adds processing power without storing HDFS data?

- **A.** The IAM node
- **B.** Task nodes
- **C.** The only core node
- **D.** The only primary node

<details>
<summary>Answer</summary>

**B. Task nodes**

⚠️ **Trap:** Core nodes can store HDFS data. Jobs still need to cope with losing task capacity.

</details>

---

### 23. A company needs a private connection to AWS that **bypasses the public internet** and can reduce latency surprises. Which service fits?

- **A.** AWS Direct Connect
- **B.** CloudFront
- **C.** An internet gateway
- **D.** A NAT gateway

<details>
<summary>Answer</summary>

**A. AWS Direct Connect**

⚠️ **Trap:** Direct Connect isn't encrypted by default. Add encryption if required.

</details>

---

### 24. A DynamoDB table has traffic that is very uneven because one partition key is requested far more than the others. What should you examine first?

- **A.** Put the table behind a NAT gateway
- **B.** Change the table's backup retention
- **C.** Whether the access pattern and keys can spread the load or be cached
- **D.** Add more IAM users

<details>
<summary>Answer</summary>

**C. Whether the access pattern and keys can spread the load or be cached**

A **hot key** can limit performance. The right fix depends on how the item is read and written.

</details>

---

### 25. A read-heavy application repeatedly requests the same database result and can tolerate brief staleness. Which design reduces database work?

- **A.** An SQS dead-letter queue
- **B.** Cache-aside with ElastiCache
- **C.** A second standby that serves no reads
- **D.** Daily database snapshots

<details>
<summary>Answer</summary>

**B. Cache-aside with ElastiCache**

The app checks the cache first and loads missing data from the database. Plan expiry or invalidation.

</details>

---

### 26. An API's callers are spread worldwide, and its API Gateway REST API is in one Region. Which built-in endpoint type routes requests through CloudFront edge locations?

- **A.** Interface VPC peering
- **B.** Private
- **C.** Regional NAT
- **D.** Edge-optimized

<details>
<summary>Answer</summary>

**D. Edge-optimized**

An edge-optimized endpoint helps global client connections; it doesn't move the backend near every user.

</details>

---

### 27. A company wants a Lambda API's execution environments initialized before a **predictable** traffic spike. What fits?

- **A.** Schedule provisioned concurrency before the spike
- **B.** Increase log retention
- **C.** Add an S3 lifecycle rule
- **D.** Set reserved concurrency to zero

<details>
<summary>Answer</summary>

**A. Schedule provisioned concurrency before the spike**

⚠️ **Trap:** Reserved concurrency limits or sets aside concurrency; it doesn't by itself pre-initialize environments.

</details>

---

### 28. A GPU is required for a containerized workload. Which compute choice should you use?

- **A.** CloudFront Functions
- **B.** AWS Fargate
- **C.** ECS or EKS on supported GPU EC2 instances
- **D.** API Gateway mock integrations

<details>
<summary>Answer</summary>

**C. ECS or EKS on supported GPU EC2 instances**

⚠️ **Trap:** **Fargate doesn't support GPUs**, even though it removes server management for other containers.

</details>
