# AWS Storage Extras - Handnote 📝

## 💾 EBS (Elastic Block Store)

### What is EBS?
- **Network-attached** storage for EC2
- **Persistent** block storage
- **Can attach/detach** while instance running
- **Scoped to AZ** (cannot attach across AZs)

### EBS Volume Types

#### gp3 (General Purpose SSD)
- ✅ **Latest generation** (recommended)
- ✅ **3,000 IOPS** baseline (up to **80,000 IOPS**; was 16,000 before Sep 2025)
- ✅ **125 MB/s** baseline throughput (up to **2,000 MiB/s**; was 1,000 MB/s)
- ✅ Size up to **64 TiB** (was 16 TiB)
- ✅ **$0.08/GB-month**

#### gp2 (General Purpose SSD)
- ✅ **3 IOPS per GB** (min 100, max 16,000)
- ✅ **Burst to 3,000 IOPS** (credit system)
- ✅ **$0.10/GB-month**

#### io1/io2 (Provisioned IOPS SSD)
- ✅ **io1: up to 64,000 IOPS**. **io2** is Block Express for all volumes since Apr 2025: up to **256,000 IOPS**, 4,000 MiB/s, 64 TiB, 99.999% durability
- ✅ **Consistent low latency**
- ✅ **Use cases**: Databases, I/O-intensive workloads
- ✅ **io2**: More durable, same price as io1

#### st1 (Throughput Optimized HDD)
- ✅ **500 IOPS**, **500 MB/s** throughput
- ✅ **Use cases**: Big data, data warehouses, log processing
- ✅ **Cannot be boot volume**

#### sc1 (Cold HDD)
- ✅ **250 IOPS**, **250 MB/s** throughput
- ✅ **Lowest cost** HDD
- ✅ **Use cases**: Throughput-oriented, infrequently accessed
- ✅ **Cannot be boot volume**

### EBS Features
- **Snapshots**: Point-in-time backups (incremental)
- **Encryption**: KMS encryption (at rest & in transit)
- **Multi-Attach**: Attach to multiple instances (io1/io2 only)
- **Fast Snapshot Restore**: Instant access to snapshots

---

## 📁 EFS (Elastic File System)

### What is EFS?
- **Managed NFS** (Network File System)
- **Shared file storage** across multiple EC2 instances
- **Scales automatically**
- **Multi-AZ** by default

### EFS Performance Modes
- **General Purpose**: Low latency, web servers
- **Max I/O**: Higher latency, higher throughput, big data (AWS now recommends General Purpose; Elastic throughput and One Zone file systems do not support Max I/O)

### EFS Throughput Modes
- **Elastic** (default and recommended): Scales up and down with the workload, pay for what you use
- **Bursting**: Scales with file system size
- **Provisioned**: Set throughput regardless of size

### EFS Storage Classes
- **Standard**: Frequently accessed
- **Infrequent Access (IA)**: 90% cost savings, lifecycle management

### EFS Features
- ✅ **Multi-AZ** (default)
- ✅ **POSIX-compliant**
- ✅ **On-premises access** via VPN/Direct Connect
- ✅ **Encryption**: At rest & in transit

### EFS Pricing
- **Storage**: $0.30/GB-month (Standard), $0.016/GB-month (IA, cut from $0.025 in Nov 2023), $0.008/GB-month (Archive)
- **Throughput**: Bursting (included), Provisioned ($6/MBps-month)


## 🗂️ AMAZON FSx FAMILY

| | **Windows File Server** | **Lustre** | **NetApp ONTAP** | **OpenZFS** |
|---|---|---|---|---|
| Protocols | **SMB** | Lustre | **NFS, SMB, iSCSI, NVMe** | **NFS** |
| Clients | Windows and Linux | **Linux** | Linux, Windows, macOS | Linux, Windows, macOS (over NFS) |
| Clue words | **Windows, SMB, Active Directory** | **HPC, ML training, S3-linked processing** | **NetApp, SnapMirror, multi-protocol** | **ZFS**, moving ZFS or Linux NFS workloads |
| Multi-AZ | Option | See deployment types below | Option | Option |

### Lustre Deployment Types

| Lustre type | Use | If a file server fails |
|---|---|---|
| **Scratch** | Temporary, short-term processing | Data is **not replicated** and doesn't persist |
| **Persistent** (SSD or HDD) | Longer-term storage and workloads | Data is replicated **within one AZ** |

- ℹ️ Newer: Lustre **Intelligent-Tiering** storage replicates data **across AZs**.
- A Lustre file system linked to **S3** shows objects as files, and results can be written **back to S3**.

### FSx Exam Clues
- **Windows** shared files with SMB and **Active Directory** → **FSx for Windows File Server**.
- Very fast shared storage for **HPC or ML**, especially processing **S3** data → **FSx for Lustre**.
- Move **NetApp** storage, use **SnapMirror**, or serve **NFS and SMB** from NetApp features → **FSx for NetApp ONTAP**.
- Move **ZFS** workloads and keep ZFS **snapshots and clones** → **FSx for OpenZFS**.
- Ordinary shared **Linux NFS** storage with automatic capacity and no special file-system requirement → **Amazon EFS**.
- ⚠️ **FSx File Gateway** is a different, on-premises access product and is **closed to new customers**.

---

---

## 🗄️ EBS vs EFS vs FSx

| Feature | EBS | EFS | FSx |
|---------|-----|-----|-----|
| **Type** | Block storage | File storage | File storage |
| **Access** | Single EC2 | Multiple EC2 | Multiple EC2/on-prem |
| **Protocol** | Block | NFS | Depends on type: SMB, Lustre, NFS, iSCSI, NVMe |
| **Use Case** | Boot volumes, databases | Shared files | Windows, Lustre HPC |

---

## 🪣 AWS STORAGE GATEWAY

### What is Storage Gateway?
- **Hybrid cloud storage**
- **Bridge** on-premises & AWS
- **Virtual appliances** or hardware

### Gateway Types

#### File Gateway
- **NFS/SMB** protocol
- **Files stored in S3**
- ✅ **Use case**: File shares in cloud

#### Volume Gateway
- **iSCSI** protocol
- **Stored Volumes**: All data on-premises, async backup to S3
- **Cached Volumes**: Frequently accessed data cached locally, all data in S3
- ✅ **Use case**: Backup, disaster recovery

#### Tape Gateway
- **VTL (Virtual Tape Library)**
- **Backup to S3/Glacier**
- ✅ **Use case**: Replace physical tape libraries

---

## 📦 AWS SNOW FAMILY

### Snowball Edge
- **Physical device** for data transfer
- **210 TB** (Storage Optimized) or **28 TB** NVMe (Compute Optimized). The older 80 TB / 42 TB models were discontinued in Nov 2024
- ⚠️ Closed to new customers since Nov 7, 2025 (AWS suggests DataSync or AWS Data Transfer Terminal)
- ⚠️ **Time-sensitive:** AWS notices say support for **Snowball Edge** ends **31 Dec 2026** in commercial Regions (AWS notes exceptions for some GovCloud and restricted-Region customers with active jobs). Existing customers should plan their move now.
- **Use cases**: Large data transfers, offline processing

### Snowmobile
- ⚠️ **Retired in 2024** — keep only for older exam questions
- **Petabyte-scale and larger** data transfer
- **45-foot shipping container**
- **Up to 100 PB** per Snowmobile
- ✅ **Use case**: Massive data center migrations

### Use Cases
- **Large data transfers** (faster than internet)
- **Offline processing** (compute on device)
- **Data center migrations**


## 🔄 AWS DATASYNC
- **Moves or copies data**, one time or **on a schedule** (not continuous)
- On-premises **NFS, SMB, HDFS or object storage** ↔ **S3, EFS, FSx**
- **Agent** for on-premises; **no agent** between AWS storage services
- **Preserves file permissions and metadata**
- **Bandwidth limits** protect your network

---

## 📤 AWS TRANSFER FAMILY
- Managed file transfer into **S3 or EFS**
- **SFTP, FTPS, FTP, AS2** (AS2 = business-to-business exchange); also browser-based transfers
- ⚠️ FTP is **unencrypted**
- ✅ **Use case**: partners keep their existing SFTP workflow, with no servers to manage

---

## 🧭 WHICH TRANSFER SERVICE?

| Need | Choose |
|---|---|
| Move or copy data, **once or on a schedule** | **DataSync** |
| On-premises apps need **ongoing access** to cloud-backed storage | **Storage Gateway** |
| Partners keep using **SFTP, FTPS, FTP or AS2** | **Transfer Family** |
| Fast local access to the **whole** dataset | **Volume Gateway, stored** |
| Primary data in AWS, with **frequently used data cached** locally | **Volume Gateway, cached** |

- Offline transfer → see the Snow Family availability note above
- ℹ️ **FSx File Gateway** (on-premises access to FSx for Windows) is **closed to new customers**
- ℹ️ Storage Gateway **Hardware Appliance**: sales ended **12 May 2025**; existing ones are supported until May 2028

---


## 🧭 SNOW EXAM CLUES

**Exam questions may still describe Snow devices; real new designs can't order them.**

| Clue in the question | Older exam answer | New design today |
|---|---|---|
| Large one-time transfer; network would take **too long** | **Snowball Edge** | **AWS Data Transfer Terminal** (physical) or a partner |
| Network is sufficient | **DataSync** | **DataSync** |
| Local compute where connectivity is limited | **Snowball Edge Compute Optimized** | **AWS Outposts** or another suitable edge option |
| Archive transferred data to Glacier | Import to **S3**, then use a **lifecycle rule** | Transfer to S3, using the needed storage class or lifecycle rule |

- In Snowball exam questions, data is imported into **S3**, not straight into a Glacier class.
- Quick estimate: **100 TB over 1 Gbps** takes about **12 days**, even in the notes' simplified calculation.
- Older Snow facts: jobs use a **KMS key**; **OpsHub** helps manage and unlock devices.

---

---

## ⚠️ CRITICAL EXAM POINTS

1. **EBS**: Block storage, single EC2, AZ-scoped
2. **EFS**: File storage, multiple EC2, multi-AZ, NFS
3. **gp3**: Latest, recommended, 3,000 IOPS baseline
4. **io1/io2**: High IOPS, databases, multi-attach support
5. **EBS Snapshots**: Incremental, cross-region copy
6. **EFS**: POSIX-compliant, on-premises access via VPN/DX
7. **Storage Gateway**: Hybrid cloud, on-premises to AWS
8. **Snowball**: Physical data transfer, large datasets
9. **EBS Encryption**: KMS encryption, at rest & in transit
10. **EFS Performance Modes**: General Purpose (low latency) vs Max I/O (high throughput)

---

## 📋 QUICK REFERENCE

### Choosing Storage
- **Boot volumes, databases**: EBS
- **Shared files, web content**: EFS
- **Windows file shares**: FSx for Windows
- **HPC workloads**: FSx for Lustre
- **Hybrid cloud**: Storage Gateway
- **Large data transfer**: Snowball

### EBS Volume Selection
- **General purpose**: gp3 (recommended) or gp2
- **High IOPS databases**: io1/io2
- **Throughput workloads**: st1
- **Infrequent access**: sc1

---

*Last Updated: Based on AWS SAA-C03 Exam Guide*
