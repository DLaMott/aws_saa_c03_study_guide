# Service Cards: Compute and Containers

What each service does. Say your answer out loud, then flip the card.

16 cards.

<div class="fc-reversible"></div>

### 1. Amazon EC2

<details>
<summary>Answer</summary>

**What it is:** Virtual servers where you choose the size, operating system and storage, and manage what runs on them.

**Use it when:** You need control of the server or software that doesn't fit a more managed option.

**Exam clues:** virtual machine, OS control, custom software

**Don't confuse it with:** Lambda: runs code without you managing servers.

</details>

---

### 2. Amazon EC2 Auto Scaling

<details>
<summary>Answer</summary>

**What it is:** Adds, removes and replaces virtual servers in a group.

**Use it when:** Demand changes, or failed servers must be replaced automatically.

**Exam clues:** desired capacity, scaling policy, health checks

**Don't confuse it with:** AWS Auto Scaling: sets scaling plans across several kinds of resources.

</details>

---

### 3. AWS Lambda

<details>
<summary>Answer</summary>

**What it is:** Runs your code when something triggers it, with no servers to manage.

**Use it when:** Work is event-driven and each run fits within the time limit.

**Exam clues:** serverless, event-driven, S3 trigger

**Don't confuse it with:** Fargate: runs your containers without you managing servers.

</details>

---

### 4. AWS Fargate

<details>
<summary>Answer</summary>

**What it is:** Runs containers without you managing the servers underneath. It works with two AWS container managers.

**Use it when:** You want containers with less server work.

**Exam clues:** serverless containers, no instances to patch

**Don't confuse it with:** ECS and EKS manage containers; Fargate supplies the computing they run on.

</details>

---

### 5. Amazon ECS

<details>
<summary>Answer</summary>

**What it is:** AWS's own service for scheduling and running containers.

**Use it when:** You want to run containers on AWS without needing Kubernetes.

**Exam clues:** tasks, services, task definitions

**Don't confuse it with:** EKS: managed Kubernetes.

</details>

---

### 6. Amazon EKS

<details>
<summary>Answer</summary>

**What it is:** Managed Kubernetes, a widely used open-source system for running containers.

**Use it when:** You already use Kubernetes or need its tools and portability.

**Exam clues:** Kubernetes, pods, portability

**Don't confuse it with:** ECS: AWS's simpler, AWS-specific container manager.

</details>

---

### 7. Amazon ECR

<details>
<summary>Answer</summary>

**What it is:** A managed store for container images.

**Use it when:** You need to store, scan and share the images your containers start from.

**Exam clues:** image registry, push and pull images

**Don't confuse it with:** ECS runs containers; this stores their images.

</details>

---

### 8. Amazon ECS Anywhere

<details>
<summary>Answer</summary>

**What it is:** Runs AWS-managed container tasks on your own servers, with the control system staying in AWS.

**Use it when:** On-premises containers should be managed the same way as AWS's own container service.

**Exam clues:** on-premises tasks, AWS control plane

**Don't confuse it with:** EKS Anywhere: Kubernetes clusters on your own infrastructure.

</details>

---

### 9. Amazon EKS Anywhere

<details>
<summary>Answer</summary>

**What it is:** Software for creating and running Kubernetes clusters on your own infrastructure.

**Use it when:** You need Kubernetes in your own data center with AWS-supported tooling.

**Exam clues:** on-premises Kubernetes

**Don't confuse it with:** EKS Distro: only the Kubernetes distribution.

</details>

---

### 10. Amazon EKS Distro

<details>
<summary>Answer</summary>

**What it is:** The open-source Kubernetes distribution that AWS's managed Kubernetes uses.

**Use it when:** You want to install and operate that same Kubernetes software yourself.

**Exam clues:** self-managed Kubernetes distribution

**Don't confuse it with:** EKS Anywhere: adds tooling for creating and managing clusters.

</details>

---

### 11. AWS Elastic Beanstalk

<details>
<summary>Answer</summary>

**What it is:** Takes your application code and sets up much of the web application environment for you.

**Use it when:** Developers want to deploy an app without assembling each resource.

**Exam clues:** upload code, platform, deployment policies

**Don't confuse it with:** CloudFormation: defines almost any infrastructure in templates.

</details>

---

### 12. AWS Batch

<details>
<summary>Answer</summary>

**What it is:** Queues and schedules large sets of computing jobs and provides capacity to run them.

**Use it when:** You have many or long-running jobs that don't need an immediate response.

**Exam clues:** job queues, batch processing, Spot

**Don't confuse it with:** Lambda: short event-driven runs.

</details>

---

### 13. AWS Outposts

<details>
<summary>Answer</summary>

**What it is:** AWS-managed hardware installed in your own site, offering supported AWS services there.

**Use it when:** Data or very low-latency processing must stay on your premises.

**Exam clues:** data residency, on-premises AWS

**Don't confuse it with:** Local Zones: AWS infrastructure near large population areas, not in your building.

</details>

---

### 14. AWS Serverless Application Repository

<details>
<summary>Answer</summary>

**What it is:** A catalog for finding, publishing and deploying ready-made serverless applications.

**Use it when:** You want to reuse or share a packaged serverless app.

**Exam clues:** pre-built apps, SAM applications

**Don't confuse it with:** Service Catalog: lets a company offer only approved products.

</details>

---

### 15. VMware Cloud on AWS

<details>
<summary>Answer</summary>

**What it is:** A way to run a VMware environment on AWS infrastructure. ⚠️ **AWS stopped reselling it on 30 Apr 2024**; it continues through **Broadcom**.

**Use it when:** An exam question wants to move VMware workloads while keeping familiar VMware tools. For a real project, check current options.

**Exam clues:** vSphere, relocate

**Don't confuse it with:** AWS Transform MGN (formerly Application Migration Service): migrates servers to run on AWS.

</details>

---

### 16. AWS Wavelength

<details>
<summary>Answer</summary>

**What it is:** Puts AWS computing inside telecom providers' 5G networks.

**Use it when:** Mobile users or devices need very low delay to your application.

**Exam clues:** 5G, mobile edge

**Don't confuse it with:** CloudFront: caches and delivers content near users.

</details>
