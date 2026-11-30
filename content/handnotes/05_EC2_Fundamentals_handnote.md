# AWS EC2 Fundamentals - Handnote 📝

## 💻 EC2 BASICS

### What is EC2?
- **Elastic Compute Cloud** - Virtual servers in AWS
- **Infrastructure as a Service (IaaS)**
- Collection of services: Instances, EBS, ELB, ASG

### EC2 Instance Options
- **Operating System**: Linux, Windows, macOS
- **CPU**: Number of vCPUs
- **Memory (RAM)**: Amount of memory
- **Storage**: EBS, EFS, Instance Store
- **Network**: Network card, public IP
- **Firewall**: Security Groups
- **Bootstrap**: EC2 User Data script

---

## 🚀 EC2 USER DATA

### Purpose
- **Bootstrap script** runs on first launch
- **Runs only once** at instance start
- **Root privileges**

### Common Tasks
- Install updates
- Install software
- Download files
- Configure applications

### Example
```bash
#!/bin/bash
yum update -y
yum install -y httpd
systemctl start httpd
systemctl enable httpd
echo "<h1>Hello World</h1>" > /var/www/html/index.html
```

### Logs Location
- **Linux**: `/var/log/cloud-init-output.log`
- **Windows**: `C:\ProgramData\Amazon\EC2-Windows\Launch\Log\UserdataExecution.log`
- **Console**: EC2 → Instances → Actions → Get system log

---

## 🖥️ EC2 INSTANCE TYPES

### Naming Convention
- **Format**: `m5.2xlarge`
- **m** = Instance class
- **5** = Generation
- **2xlarge** = Size

### Instance Classes

#### General Purpose (M, T, Mac)
- **Balanced** compute, memory, networking
- **Use cases**: Web servers, code repositories
- **Examples**: `t2.micro`, `m5.large`

#### Compute Optimized (C)
- **High CPU** performance
- **Use cases**: Batch processing, media transcoding, HPC, ML, game servers
- **Examples**: `c5.xlarge`, `c6i.2xlarge`

#### Memory Optimized (R, X, Z)
- **High RAM** for large datasets in memory
- **Use cases**: Databases, in-memory caches, BI, real-time big data
- **Examples**: `r5.xlarge`, `x1e.32xlarge`

#### Storage Optimized (I, D, H)
- **High IOPS** for local storage
- **Use cases**: NoSQL databases, data warehousing, file systems
- **Examples**: `i3.xlarge`, `d2.2xlarge`

#### Accelerated Computing (P, G, F, Inf)
- **GPUs** or specialized hardware
- **Use cases**: ML, graphics, video processing
- **Examples**: `p3.2xlarge`, `g4dn.xlarge`

### Burstable Performance (T)
- **Baseline performance** with ability to burst
- **CPU Credits**: Earn when idle, spend when busy
- **Unlimited mode**: Pay extra for sustained high CPU


## 🧠 INSTANCE FAMILY CHEAT SHEET

| Family | Think | Exam clue |
|---|---|---|
| **M** | General purpose | Balanced web or application server |
| **T** | Burstable | Mostly idle with occasional spikes; dev and test |
| **C** | Compute | Batch processing, encoding, HPC, game servers |
| **R** | RAM | In-memory caches and analytics, databases |
| **X** | Even more memory | Very large in-memory databases such as **SAP HANA** |
| **I** | Fast local storage | High random I/O on local NVMe |
| **D** | Dense storage | Large amounts of local HDD |
| **P** | GPU | **Training** machine learning models |
| **G** | Graphics GPU | Graphics and video; ML **inference** |
| **Inf / Trn** | AWS ML chips | **Inf** = inference, **Trn** = training |

- A **`g` after the generation** (such as `m7g`) means **Graviton**, AWS's **ARM** processor. Clue: better **price-performance**, if your software runs on ARM.

---

## 🔋 BURSTABLE (T) INSTANCES

- A T instance **earns CPU credits** while below its baseline and **spends** them to burst.
- **Standard mode:** when credits run out, performance drops toward the **baseline**. Clue: "fast at first, slow after sustained load."
- **Unlimited mode:** it can keep bursting. If average use stays above baseline (over 24 hours), you **pay extra**. Clue: "the bill rose during sustained load."
- **T3, T3a and T4g** start in Unlimited mode by default.
- For **steady, sustained** CPU load, a non-burstable family (such as **M** or **C**) is usually the better fit.

---

---

## 🔐 SECURITY GROUPS

### Features
- **Virtual firewall** for EC2 instances
- **Stateful**: Return traffic automatically allowed
- **Default**: Deny all inbound, Allow all outbound
- **Can attach multiple** security groups to instance

### Rules
- **Type**: Protocol (TCP, UDP, ICMP, etc.)
- **Port Range**: Specific port or range
- **Source**: IP (CIDR) or Security Group
- ⚠️ **Allow rules only.** Security groups **cannot deny**. To block a specific IP, use a **network ACL** deny rule

### Best Practices
- ✅ **Least privilege** - only necessary ports
- ✅ **Reference security groups** instead of IPs when possible
- ✅ **Separate security groups** for different tiers (web, app, DB)

---

## 🔑 EC2 INSTANCE CONNECT

### Purpose
- **Browser-based SSH** access
- **No SSH key** needed
- **Temporary credentials**

### How It Works
1. Click "Connect" in EC2 Console
2. Select "EC2 Instance Connect"
3. Click "Connect" (opens browser-based terminal)

### Requirements
- ✅ The **`ec2-instance-connect`** package on the instance (preinstalled on Amazon Linux 2023 standard, recent Amazon Linux 2 and Ubuntu 20.04+)
- ✅ **IAM permissions for the user** who connects
- ✅ **Security group** allows SSH (port 22): for the **browser** connection, from the Region's **EC2 Instance Connect managed prefix list**
- ✅ A network path to the instance (for no public IP, use an **EC2 Instance Connect Endpoint**)
- ℹ️ The **SSM Agent and an instance role** are for **Session Manager**, a different feature

---

## 💰 EC2 PURCHASING OPTIONS

### On-Demand Instances
- ✅ **Pay per second** (no commitment)
- ✅ **No upfront costs**
- ✅ **Use cases**: Short-term, unpredictable workloads
- ⚠️ **Most expensive** option

### Reserved Instances
- ✅ **Up to 72% discount** vs On-Demand
- ✅ **1 or 3 year** commitment
- ✅ **Payment options**: All Upfront, Partial Upfront, No Upfront
- ✅ **Types**: Standard, Convertible (Scheduled RIs can no longer be bought — AWS has no plans to offer them again)

### Savings Plans
- ✅ **Up to 72% discount**
- ✅ **Flexible** (EC2, Lambda, Fargate)
- ✅ **1 or 3 year** commitment
- ✅ **Compute Savings Plans**: Most flexible
- ✅ **EC2 Instance Savings Plans**: Less flexible (instance family in one Region), up to the larger discount
- ℹ️ AWS also offers **Database** and **SageMaker AI** Savings Plans

### Spot Instances
- ✅ **Up to 90% discount**
- ⚠️ **Can be terminated** by AWS with 2-minute notice
- ✅ **Use cases**: Fault-tolerant, flexible workloads
- ✅ **Spot Fleet**: Automatically launch best Spot instances

### Dedicated Instances
- ✅ **Instances on hardware** not shared with other customers
- ⚠️ No view of the server's **sockets or cores**
- ⚠️ **No instance placement** control (placement control is a Dedicated Host feature)
- ✅ **Compliance** requirements

### Dedicated Hosts
- ✅ **Physical server** you control, with visibility of **sockets, cores and host ID**
- ✅ **Bring Your Own License (BYOL)**
- ✅ **Compliance** requirements
- ⚠️ **Most expensive** option


## 🧾 WHICH PURCHASING OPTION?

| Requirement | Choose |
|---|---|
| Short or unpredictable; can't be interrupted | **On-Demand** |
| Steady use for 1 or 3 years | **Reserved Instances** or **Savings Plans** |
| Can be interrupted and resumed | **Spot** (never for work that can't be interrupted) |
| Steady baseline plus spikes | **RI or Savings Plan** for the baseline, plus **On-Demand or Spot** for spikes (Spot only if interruptible) |
| Change family or Region, or use Fargate and Lambda | **Compute Savings Plan** (up to 66%) |
| Stay with one family in one Region for a bigger discount | **EC2 Instance Savings Plan** (up to 72%) |
| **Guarantee capacity** in an AZ | **On-Demand Capacity Reservation** or **zonal** Reserved Instance |
| Per-socket or per-core licenses (BYOL) | **Dedicated Host** |
| Only need hardware not shared with other customers | **Dedicated Instance** |

- **Regional** Reserved Instances and **Savings Plans** are discounts: they **do not reserve capacity**.
- A **zonal** Reserved Instance gives a discount **and** reserves capacity. A **Capacity Reservation** has no discount by itself.

---

---

## ⚡ SPOT INSTANCES

### How It Works
1. Optionally set a **maximum price** (default = On-Demand price)
2. Instance runs while AWS has spare capacity and spot price < your max price
3. AWS can interrupt it (2-min notice) — mainly when it **needs the capacity back**, or if spot price > your max price

### Spot Instance Interruption
- **2-minute warning** via instance metadata or CloudWatch Events
- **Spot Instance Request** can be stopped/terminated

### Spot Fleet
- **Automatically launch** best Spot instances
- **Multiple instance types** & AZs
- **Target capacity** maintained automatically
- **Strategies**: **PriceCapacityOptimized** (recommended), CapacityOptimized, Diversified, LowestPrice (not recommended)

### Use Cases
- ✅ **Fault-tolerant** workloads
- ✅ **Flexible** start/end times
- ✅ **Cost-sensitive** applications
- ✅ **Big data**, containerized workloads

---

## 💾 EC2 INSTANCE STORAGE

### EBS Volumes
- **Network-attached** storage
- **Persistent** (survives instance termination if not deleted)
- **Types**: gp2, gp3, io1, io2, st1, sc1
- **Can attach/detach** while instance running

### Instance Store
- **Ephemeral** storage (lost on stop/terminate)
- **Physically attached** to host
- **Higher IOPS** than EBS
- **Use cases**: Cache, temporary data, buffers

### EFS
- **Network file system** (NFS)
- **Shared** across multiple instances
- **Scales automatically**
- **Use cases**: Content management, web serving, data sharing

---

## 🌐 ELASTIC IP ADDRESSES

### Features
- **Static public IP** address
- **Can remap** to different instances
- **$0.005/hour** for every Elastic IP, attached or not (since 1 Feb 2024)
- ⚠️ **Not free** when attached to a running instance any more (older material says it is)

### Use Cases
- **Fixed IP** for applications
- **Failover** scenarios
- **DNS** pointing to static IP

---

## 📊 EC2 PLACEMENT GROUPS

### Cluster Placement Group
- **Low latency** (same AZ, same rack)
- **High network throughput**
- **Use cases**: HPC, big data

### Spread Placement Group
- **Maximize availability** (different hardware)
- **7 instances per AZ** (max)
- **Use cases**: Critical applications

### Partition Placement Group
- **Multiple partitions** per AZ
- **Up to 7 partitions per AZ**
- **Use cases**: Large distributed systems (HDFS, Cassandra)


## 🪪 INSTANCE METADATA (IMDS)
- URL: `http://169.254.169.254/latest/meta-data/`
- **IMDSv2** needs a session token (PUT first); protects against **SSRF**
- Enforce with `HttpTokens=required`

---

---

## ⚠️ CRITICAL EXAM POINTS

1. **EC2 User Data** - Runs once on first launch, root privileges
2. **Security Groups** - Stateful, default deny inbound, allow outbound
3. **IAM Roles** - Use for EC2 (not IAM users), auto-rotate credentials
4. **Instance Types** - M (general), C (compute), R (memory), I/D (storage)
5. **Spot Instances** - Up to 90% discount, 2-min termination notice
6. **Reserved Instances** - Up to 72% discount, 1-3 year commitment
7. **Instance Store** - Ephemeral, lost on stop/terminate
8. **EBS Volumes** - Persistent, can attach/detach
9. **Elastic IP** - $0.005/hour, attached or not (since Feb 2024)
10. **Placement Groups** - Cluster (low latency), Spread (availability), Partition (large scale)

---

## 📋 QUICK REFERENCE

### Instance Type Selection
- **Web servers**: General Purpose (M, T)
- **Databases**: Memory Optimized (R)
- **HPC/ML**: Compute Optimized (C) or Accelerated (P, G)
- **Big Data**: Storage Optimized (I, D)

### Purchasing Strategy
- **Predictable workload**: Reserved Instances
- **Fault-tolerant**: Spot Instances
- **Short-term**: On-Demand
- **Compliance**: Dedicated Hosts

### Security Best Practice
```
Internet → Security Group (Allow 80, 443)
         ↓
    EC2 Instance (IAM Role for S3 access)
```

---

*Last Updated: Based on AWS SAA-C03 Exam Guide*
