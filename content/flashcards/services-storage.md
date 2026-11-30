# Service Cards: Storage

What each service does. Say your answer out loud, then flip the card.

7 cards.

<div class="fc-reversible"></div>

### 1. Amazon S3

<details>
<summary>Answer</summary>

**What it is:** Storage for files as objects in buckets, accessed through web requests.

**Use it when:** You need highly durable storage for files, backups, logs or static website content.

**Exam clues:** object storage, buckets, data lake

**Don't confuse it with:** EBS: disk-like block storage for a server. EFS: a shared file system.

</details>

---

### 2. Amazon S3 Glacier

<details>
<summary>Answer</summary>

**What it is:** Low-cost archive storage classes for data you rarely read.

**Use it when:** Data must be kept for a long time and you can accept archive pricing and, for some classes, retrieval delays.

**Exam clues:** archive, retention, Deep Archive

**Don't confuse it with:** S3 Standard: for frequently used data.

</details>

---

### 3. Amazon EBS

<details>
<summary>Answer</summary>

**What it is:** Disk-like block storage volumes for virtual servers, kept in one Availability Zone.

**Use it when:** A server needs a persistent disk, such as for its operating system or a database.

**Exam clues:** block storage, volumes, snapshots

**Don't confuse it with:** Instance store: temporary disks on the physical host.

</details>

---

### 4. Amazon EFS

<details>
<summary>Answer</summary>

**What it is:** A shared Linux file system that grows and shrinks automatically.

**Use it when:** Many servers, containers or functions need the same files.

**Exam clues:** NFS, shared Linux files

**Don't confuse it with:** EBS: block volumes in one Availability Zone. Attaching one volume to several instances needs Multi-Attach, which has limits.

</details>

---

### 5. Amazon FSx (all types)

<details>
<summary>Answer</summary>

**What it is:** Managed versions of specialized file systems: Windows, Lustre, NetApp ONTAP and OpenZFS.

**Use it when:** You need the features or compatibility of one of those file systems.

**Exam clues:** SMB, HPC, NetApp, ZFS

**Don't confuse it with:** EFS: general shared Linux storage.

</details>

---

### 6. AWS Backup

<details>
<summary>Answer</summary>

**What it is:** A central place to schedule, keep and protect recovery copies for supported AWS services.

**Use it when:** You need consistent data protection rules across services or accounts.

**Exam clues:** backup plans, vaults, Vault Lock

**Don't confuse it with:** Replication copies current changes; backups let you return to an earlier point.

</details>

---

### 7. AWS Storage Gateway

<details>
<summary>Answer</summary>

**What it is:** Connects on-premises applications to AWS storage through familiar file, disk or tape interfaces.

**Use it when:** Local systems should keep working in familiar ways while data is stored in AWS.

**Exam clues:** hybrid storage, local cache, virtual tapes

**Don't confuse it with:** DataSync: moves or copies data rather than acting as your app's storage.

</details>
