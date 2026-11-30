# Breakdowns: Storage and Databases

Comparisons and key points. Recall as much as you can, then flip the card.

19 cards.

### 1. S3, EBS, EFS and instance store: how are they different?

<details>
<summary>Answer</summary>

| Storage | Kind | Remember |
|---|---|---|
| **S3** | Objects | Files in buckets, accessed through web requests |
| **EBS** | Block disk | Persistent volume in one AZ |
| **EFS** | Shared file system | Many Linux clients; Regional file systems span AZs |
| **Instance store** | Temporary block disk | Physically on the host; don't keep the only copy there |

</details>

---

### 2. S3 storage classes: frequently or infrequently used data

<details>
<summary>Answer</summary>

| Class | Use | Remember |
|---|---|---|
| **Standard** | Frequent access | General starting choice |
| **Intelligent-Tiering** | Unknown or changing access | Moves eligible objects between tiers; monitoring fee |
| **Standard-IA** | Infrequent, needs quick access | Retrieval charge; 30-day minimum storage charge |
| **One Zone-IA** | Infrequent and recreatable | One AZ; 30-day minimum storage charge |
| **Express One Zone** | Very low-latency frequent access | One AZ; specialized directory buckets |

</details>

---

### 3. S3 archive classes: Instant, Flexible and Deep Archive

<details>
<summary>Answer</summary>

| Glacier class | Retrieval | Minimum storage charge period |
|---|---|---|
| **Instant Retrieval** | Milliseconds | 90 days |
| **Flexible Retrieval** | Expedited, standard or bulk; minutes to hours. Restore first | 90 days |
| **Deep Archive** | Standard within about 12 hours; bulk within about 48. Restore first | 180 days |

Choose using **how quickly data must return**, not storage price alone.

</details>

---

### 4. S3 encryption choices

<details>
<summary>Answer</summary>

| Choice | Who manages what? |
|---|---|
| **SSE-S3** | S3 manages the encryption keys; default for new objects |
| **SSE-KMS** | Uses KMS keys, with key controls and usage logs |
| **DSSE-KMS** | Two layers of server-side encryption with KMS |
| **SSE-C** | You supply the key with requests. Since April 2026 it is disabled by default for new general purpose buckets, and for existing ones in accounts that had no SSE-C objects |
| **Client-side** | Data is encrypted before upload |

</details>

---

### 5. S3 protection: versioning, replication, Object Lock and lifecycle

<details>
<summary>Answer</summary>

- **Versioning:** keeps versions so overwritten or ordinarily deleted objects can be recovered.
- **Replication:** copies eligible objects to another bucket, asynchronously. **It isn't a complete backup.**
- **Object Lock:** prevents protected object versions from being overwritten or deleted during retention, according to its mode or legal hold.
- **Lifecycle:** moves or expires objects according to rules.

</details>

---

### 6. S3 access: bucket policy, presigned URL, access point and Block Public Access

<details>
<summary>Answer</summary>

- **Bucket policy:** permissions attached to the bucket.
- **Presigned URL:** temporary access using the signer's permissions.
- **Access point:** a separate named entry with its own policy for shared data.
- **Block Public Access:** guards against public access allowed through policies or ACLs.

</details>

---

### 7. EBS volume types: gp3, io2, st1 and sc1

<details>
<summary>Answer</summary>

| Type | Use | Remember |
|---|---|---|
| **gp3 SSD** | General purpose | Performance can be set separately from size; baseline 3,000 IOPS and 125 MiB/s |
| **io2 Block Express SSD** | Demanding databases | High, consistent IOPS |
| **st1 HDD** | Frequent, large sequential access | Throughput; **not a boot volume** |
| **sc1 HDD** | Less frequent sequential data | Lowest-cost HDD choice; **not a boot volume** |

</details>

---

### 8. EBS snapshots: what should you remember?

<details>
<summary>Answer</summary>

- A point-in-time **backup** of a volume, stored in AWS-managed S3 storage.
- Later standard snapshots are **incremental**: they save changed blocks.
- Create a volume from a snapshot to place data in **another AZ**.
- **Copy snapshots** to another Region for recovery.
- To encrypt an unencrypted volume's data, use an **encrypted copy or new encrypted volume**.

</details>

---

### 9. EFS choices: throughput, availability and lifecycle

<details>
<summary>Answer</summary>

- **Elastic throughput:** adjusts for changing demand.
- **Provisioned throughput:** you set the needed throughput.
- **Bursting throughput:** depends on file system size and burst credits.
- **Regional:** stores data across multiple AZs. **One Zone:** one AZ.
- **Lifecycle management:** moves less-used files to lower-cost classes.

</details>

---

### 10. FSx family: Windows, Lustre, ONTAP and OpenZFS

<details>
<summary>Answer</summary>

| Type | Clue |
|---|---|
| **Windows File Server** | SMB, Windows features, Active Directory |
| **Lustre** | HPC, machine learning, S3-linked high-speed processing |
| **NetApp ONTAP** | NetApp features, multiple access protocols, SnapMirror |
| **OpenZFS** | ZFS migration, NFS, snapshots and clones |

</details>

---

### 11. Storage Gateway types

<details>
<summary>Answer</summary>

| Gateway | What applications see | Use |
|---|---|---|
| **S3 File Gateway** | File shares | Files stored as S3 objects with local caching |
| **Volume Gateway: cached** | iSCSI disks | Primary data in AWS, frequently used data local |
| **Volume Gateway: stored** | iSCSI disks | Primary data local, backed up to AWS |
| **Tape Gateway** | Virtual tape library | Replace physical backup tapes |

FSx File Gateway is a separate older option, closed to new customers.

</details>

---

### 12. Choosing an AWS database

<details>
<summary>Answer</summary>

| Need | Start with |
|---|---|
| Relational application data | **RDS or Aurora** |
| Key-value or document access at scale | **DynamoDB** |
| MongoDB compatibility | **DocumentDB** |
| Cassandra compatibility | **Keyspaces** |
| Relationships form the main question | **Neptune** |
| Large analytical reporting | **Redshift** |
| Cached reads or sessions | **ElastiCache** |

</details>

---

### 13. RDS: Multi-AZ DB instance vs. Multi-AZ DB cluster vs. read replica

<details>
<summary>Answer</summary>

| | **Multi-AZ instance** | **Multi-AZ cluster** | **Read replica** |
|---|---|---|---|
| Main purpose | Failover | Failover and reads | Read scaling; can be promoted |
| Standby reads | No | Yes | Replica accepts reads |
| Replication | Synchronous standby | Semisynchronous | Asynchronous |

On older questions, plain **Multi-AZ** usually means the instance deployment.

</details>

---

### 14. Aurora endpoints: cluster, reader, instance and custom

<details>
<summary>Answer</summary>

| Endpoint | Connects to |
|---|---|
| **Cluster (writer)** | Current writer |
| **Reader** | Available readers, balancing new connections |
| **Instance** | One particular instance |
| **Custom** | A chosen group of instances |

During failover, applications still need to handle reconnecting.

</details>

---

### 15. RDS recovery and connections: backups, snapshots and RDS Proxy

<details>
<summary>Answer</summary>

- **Automated backups:** support point-in-time recovery within the retention window.
- **Manual snapshots:** kept until you delete them.
- **Restores:** create a **new database** instance or cluster.
- **RDS Proxy:** pools and shares database connections, useful with many short-lived clients such as Lambda.

</details>

---

### 16. DynamoDB keys and secondary indexes

<details>
<summary>Answer</summary>

- **Partition key:** helps distribute data and locate items.
- **Sort key:** orders related items with the same partition key.
- **LSI:** same partition key, different sort key; create **with the table**.
- **GSI:** can use a different partition key and sort key; can be added later. Reads are eventually consistent.

</details>

---

### 17. DynamoDB features: capacity, DAX, TTL, Streams and global tables

<details>
<summary>Answer</summary>

- **On-demand:** handles variable traffic without capacity planning. **Provisioned:** set capacity, optionally auto scale.
- **DAX:** cache for very fast eventually consistent reads.
- **TTL:** automatically expires items, not at an exact instant.
- **Streams:** item changes, retained for **24 hours**.
- **Global tables:** multi-Region replicas that can accept writes.

</details>

---

### 18. ElastiCache: Valkey/Redis OSS vs. Memcached

<details>
<summary>Answer</summary>

| Need | Usually choose |
|---|---|
| Replication, automatic failover, rich data types, pub/sub | **Valkey or Redis OSS** |
| Simple multithreaded cache with data split across nodes | **Memcached** |

For node-based Memcached, don't expect replication or backups. Serverless features differ.

</details>

---

### 19. Caching strategies: cache-aside, write-through and TTL

<details>
<summary>Answer</summary>

- **Cache-aside:** read cache first; on a miss, read the database and fill the cache.
- **Write-through:** update the cache as data is written to the database.
- **TTL:** expire cached entries after a set time.
- **Trade-off:** caching improves speed but can return stale data. Plan invalidation or expiry.

</details>
