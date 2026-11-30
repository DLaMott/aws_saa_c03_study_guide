# Breakdowns: EC2 and Compute

Comparisons and key points. Recall as much as you can, then flip the card.

19 cards.

### 1. EC2 instance families: the big picture

<details>
<summary>Answer</summary>

| Category | Main letters to recognize | Think of |
|---|---|---|
| General purpose | **T, M** (also Mac) | Balance; web and app servers |
| Compute optimized | **C** | CPU-heavy work |
| Memory optimized | **R, X, U, z1d** | Large data held in memory |
| Storage optimized | **I, D, H, Im, Is** | Heavy local disk access |
| Accelerated computing | **P, G, Trn, Inf, F** (and others) | GPUs or special chips |
| High-performance computing | **Hpc** | Large scientific and engineering jobs |

</details>

---

### 2. General purpose EC2 (T and M): what are they for?

<details>
<summary>Answer</summary>

**A balance of CPU, memory and networking.**

- **T:** burstable. Good for low or uneven CPU use with occasional spikes.
- **M:** steady, balanced performance.
- **Examples:** web servers, application servers, code repositories, development environments.
- **Clue to leave it:** one resource, such as CPU or memory, is clearly the bottleneck.

</details>

---

### 3. Burstable (T) instances: how do CPU credits work?

<details>
<summary>Answer</summary>

- Each size has a **baseline** CPU level.
- Using less than the baseline **earns credits**; going above it **spends** them.
- **Standard mode:** when available credits run out, performance drops toward the baseline.
- **Unlimited mode:** can keep bursting, possibly with **extra charges**.
- **Typical fit:** low-to-moderate CPU use. Sustained high use in unlimited mode can add charges.

</details>

---

### 4. Compute optimized EC2 (C): when do you choose it?

<details>
<summary>Answer</summary>

**CPU is the bottleneck.**

- Batch processing
- Media transcoding
- High-traffic compute-heavy servers
- Scientific modeling and some machine learning inference

**Compare:** needs a lot of memory → **R or X**. Needs a GPU → **P or G**.

</details>

---

### 5. Memory optimized EC2 (R, X, U, z1d): when do you choose it?

<details>
<summary>Answer</summary>

**Large datasets must fit in memory.**

- **R:** common memory-heavy choice, such as databases and caches.
- **X and U:** much larger memory needs; U is for very high memory workloads.
- **z1d:** high processor speed with plenty of memory.
- **Clues:** in-memory database, real-time analytics on large data, memory pressure.

</details>

---

### 6. Storage optimized EC2 (I, D, H and others): when do you choose them?

<details>
<summary>Answer</summary>

**The work needs very heavy access to local storage.**

- **I families:** very high random input/output with fast SSD storage.
- **D and H families:** large amounts of data read and written in sequence.
- **Clues:** local database storage, data processing, distributed file systems.
- ⚠️ **Instance store is temporary.** Check how the application copies or recovers data.

</details>

---

### 7. Accelerated computing EC2: what are P, G, Trn, Inf and F?

<details>
<summary>Answer</summary>

| Family | Broad use |
|---|---|
| **P** | Powerful GPUs, such as model training and HPC |
| **G** | Graphics and GPU workloads, including some inference |
| **Trn** | AWS Trainium chips, for model training and, in newer generations, inference |
| **Inf** | AWS chips aimed at inference (using a trained model) |
| **F** | FPGAs: programmable hardware |

For the exam, start with the clue **GPU or specialized hardware**.

</details>

---

### 8. How do you read an instance name such as `c7gn.2xlarge`?

<details>
<summary>Answer</summary>

| Part | Meaning |
|---|---|
| `c` | Series: compute optimized |
| `7` | Generation |
| `g` | AWS **Graviton** processor |
| `n` | Network and EBS optimized |
| `2xlarge` | Size |

Letters can depend on their position: a starting `g` means a graphics family; `g` after the generation means Graviton.

</details>

---

### 9. Common instance-name option letters: a, g, i, d, n and e

<details>
<summary>Answer</summary>

| Letter | Meaning |
|---|---|
| `a` | AMD processor |
| `g` | AWS Graviton processor |
| `i` | Intel processor |
| `d` | Local instance store disks |
| `n` | Network and EBS optimized |
| `e` | Extra memory, storage or GPU memory, depending on the family |

</details>

---

### 10. EC2 purchasing: On-Demand, Savings Plans, Reserved Instances and Spot

<details>
<summary>Answer</summary>

| Option | Commitment | Best clue |
|---|---|---|
| **On-Demand** | None | Short or unpredictable work that can't be interrupted |
| **Savings Plans** | Hourly spend, 1 or 3 years | Steady use with a discount commitment |
| **Reserved Instances** | 1 or 3 years | Steady use matching reservation attributes |
| **Spot** | Pay the current Spot price while running | Flexible work that handles **interruption** |

</details>

---

### 11. Compute Savings Plan vs. EC2 Instance Savings Plan

<details>
<summary>Answer</summary>

| | **Compute** | **EC2 Instance** |
|---|---|---|
| Flexibility | Across families and Regions; also Fargate and Lambda | One instance family in one Region |
| Maximum discount often cited | Up to 66% | Up to 72% |
| Choose when | Flexibility matters | The workload will stay in that family and Region |

</details>

---

### 12. Dedicated Hosts vs. Dedicated Instances vs. Capacity Reservations

<details>
<summary>Answer</summary>

| Option | What you're getting | Clue |
|---|---|---|
| **Dedicated Host** | A physical server allocated to you, with host-level visibility | Socket or core **licensing** |
| **Dedicated Instance** | Instances on hardware dedicated to your account | Hardware isolation, without host control |
| **On-Demand Capacity Reservation** | Reserved EC2 capacity in an AZ | **Must be able to launch** capacity there; not itself a term discount |

</details>

---

### 13. Placement groups: cluster, spread and partition

<details>
<summary>Answer</summary>

| Type | Arrangement | Choose for |
|---|---|---|
| **Cluster** | Close together in one AZ | Very low latency and high network throughput |
| **Spread** | Each instance on distinct hardware | A **few critical instances** |
| **Partition** | Groups separated onto different racks | Large distributed systems such as Kafka and HDFS |

Rack-level spread groups allow **7 running instances per AZ per group**. Partition groups allow **7 partitions per AZ**.

</details>

---

### 14. EC2 states: stop, hibernate and terminate

<details>
<summary>Answer</summary>

| Action | Memory | EBS root disk | Later |
|---|---|---|---|
| **Stop** | Lost | Kept | Start again |
| **Hibernate** | Saved to the encrypted EBS root disk | Kept | Resume with memory restored |
| **Terminate** | Lost | Depends on delete-on-termination (root normally deleted) | Instance can't be restarted |

Hibernate needs supported settings. Instance store data doesn't survive stop or terminate.

</details>

---

### 15. EC2 launch pieces: AMI, user data, metadata and instance profile

<details>
<summary>Answer</summary>

- **AMI:** the starting image used to launch an instance.
- **User data:** startup instructions or data supplied to the instance; scripts typically run on first boot.
- **Instance metadata:** information the instance can read about itself. Use **IMDSv2**.
- **Instance profile:** passes an **IAM role** to the instance for temporary credentials.

</details>

---

### 16. Auto Scaling policy types

<details>
<summary>Answer</summary>

| Policy | Idea |
|---|---|
| **Target tracking** | Keep a measure near a target, like a thermostat |
| **Step** | Change capacity by different amounts depending on alarm size |
| **Simple** | One adjustment triggered by an alarm, followed by cooldown |
| **Scheduled** | Change capacity at known times |
| **Predictive** | Forecast repeating demand and prepare ahead |

</details>

---

### 17. Load balancers: Application, Network and Gateway

<details>
<summary>Answer</summary>

| Type | Use | Clues |
|---|---|---|
| **ALB** | HTTP and HTTPS applications | Path or host routing, redirects |
| **NLB** | TCP, UDP and TLS traffic | Very high throughput, static IP addresses |
| **GWLB** | Send traffic through network appliances | Third-party firewalls and inspection |

</details>

---

### 18. Lambda limits and concurrency: what should you remember?

<details>
<summary>Answer</summary>

- **Memory:** 128 MB to 10 GB; more memory also gives more CPU.
- **Temporary storage:** 512 MB to 10 GB.
- **On-demand timeout:** **30 minutes** since 19 Nov 2026; exam material may say **15**.
- **Reserved concurrency:** sets aside **and caps** capacity for a function.
- **Provisioned concurrency:** initializes environments ahead of time to reduce cold starts; costs extra.

</details>

---

### 19. Choosing compute: EC2, containers, Lambda, Batch or Beanstalk

<details>
<summary>Answer</summary>

| Need | Start with |
|---|---|
| Control of servers and operating system | **EC2** |
| Run containers | **ECS or EKS** |
| Containers without managing servers | **Fargate** with ECS or EKS |
| Short event-driven code | **Lambda** |
| Queued or long batch jobs | **Batch** |
| Upload an app and have its environment set up | **Elastic Beanstalk** |

</details>
