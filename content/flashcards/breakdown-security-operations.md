# Breakdowns: Security, Integration and Operations

Comparisons and key points. Recall as much as you can, then flip the card.

21 cards.

### 1. IAM identities: user, group, role and policy

<details>
<summary>Answer</summary>

- **User:** an IAM identity with long-term credentials available.
- **Group:** collection of IAM users; no nesting and not a Principal.
- **Role:** assumed to get temporary permissions.
- **Policy:** rules describing permissions or permission limits.

</details>

---

### 2. Permission policies and limits: identity, resource, boundary, SCP and RCP

<details>
<summary>Answer</summary>

| Type | Job |
|---|---|
| **Identity-based** | Permissions on users, groups or roles |
| **Resource-based** | Permissions on a resource naming a Principal |
| **Boundary** | Maximum identity-policy permissions for a user or role |
| **SCP** | Limits principals in member accounts |
| **RCP** | Limits access to supported resources in member accounts |

Boundaries, SCPs and RCPs **don't grant access**.

</details>

---

### 3. How does IAM decide access?

<details>
<summary>Answer</summary>

1. Normally starts with **deny**.
2. An **explicit deny wins**.
3. Same account: an identity **or** resource allow is generally enough.
4. Cross-account: **both sides** must allow.
5. Applicable limits can block it.

KMS key policies and role trust policies have special requirements.

</details>

---

### 4. Encryption keys: AWS owned vs. AWS managed vs. customer managed

<details>
<summary>Answer</summary>

| KMS key type | Control |
|---|---|
| **AWS owned** | AWS owns and manages it; you don't manage it in your account |
| **AWS managed** | Visible in your account, managed by AWS for a service |
| **Customer managed** | You control policy, enabling and other supported settings |

</details>

---

### 5. Envelope encryption: how does it work?

<details>
<summary>Answer</summary>

1. Request a **data key** from KMS.
2. Encrypt data with the plaintext data key.
3. Remove the plaintext key when finished.
4. Store the **encrypted data key** with the encrypted data.
5. To read, ask KMS to decrypt that key, then decrypt the data.

</details>

---

### 6. Secrets Manager vs. Systems Manager Parameter Store

<details>
<summary>Answer</summary>

| | **Secrets Manager** | **Parameter Store** |
|---|---|---|
| Main use | Secrets | Configuration; can store SecureString values |
| Built-in rotation workflow | Yes | No |
| Clue | Rotate credentials | Hierarchical configuration, often lower cost |

</details>

---

### 7. Detection services: GuardDuty, Inspector, Macie, Detective and Security Hub

<details>
<summary>Answer</summary>

| Service | Remember |
|---|---|
| **GuardDuty** | Suspicious activity and threats |
| **Inspector** | Software vulnerabilities and network exposure |
| **Macie** | Sensitive data in S3 |
| **Detective** | Investigate what happened |
| **Security Hub** | Bring security findings and posture together |

</details>

---

### 8. Protection services: WAF, Shield, Network Firewall and Firewall Manager

<details>
<summary>Answer</summary>

| Service | Remember |
|---|---|
| **WAF** | Web request rules |
| **Shield** | DDoS protection |
| **Network Firewall** | Inspect VPC traffic |
| **Firewall Manager** | Apply protections centrally across accounts |

</details>

---

### 9. Cognito user pools vs. identity pools

<details>
<summary>Answer</summary>

- **User pool:** sign-up and sign-in directory; issues tokens.
- **Identity pool:** exchanges identities for **temporary AWS credentials**.
- They can be used **together**.

</details>

---

### 10. Directory choices: Managed Microsoft AD, AD Connector and Simple AD

<details>
<summary>Answer</summary>

- **AWS Managed Microsoft AD:** real Microsoft AD in AWS; supports trusts.
- **AD Connector:** proxy to existing AD; **not for FSx for Windows**.
- **Simple AD:** Samba-based, compatible with some AD features; no trusts and **closed to new customers**.

</details>

---

### 11. CloudWatch vs. CloudTrail vs. Config

<details>
<summary>Answer</summary>

| Question | Service |
|---|---|
| How is it performing? | **CloudWatch** |
| Who made the API call? | **CloudTrail** |
| How did the configuration change, and is it compliant? | **Config** |

</details>

---

### 12. SQS vs. SNS vs. EventBridge vs. Kinesis

<details>
<summary>Answer</summary>

| Service | Think of | Clue |
|---|---|---|
| **SQS** | Work queue | Buffer and decouple |
| **SNS** | Publish to subscribers | Fan-out notifications |
| **EventBridge** | Event router | Rules, software events, schedules |
| **Kinesis Data Streams** | Replayable stream | Real-time records and multiple consumers |

</details>

---

### 13. SQS standard vs. FIFO queues

<details>
<summary>Answer</summary>

| | **Standard** | **FIFO** |
|---|---|---|
| Delivery | At least once | Prevents duplicate sends within defined rules |
| Order | Best effort | Ordered within a message group |
| Clue | Very high scale; duplicates acceptable | Order matters |

Consumers should still handle retries safely.

</details>

---

### 14. SQS numbers and settings to recognize

<details>
<summary>Answer</summary>

- **Retention:** default 4 days; maximum 14 days.
- **Visibility timeout:** default 30 seconds; maximum 12 hours.
- **Long polling:** wait up to 20 seconds to reduce empty receives.
- **Dead-letter queue:** holds messages that repeatedly fail processing.
- **Message size:** up to 1 MiB; older questions may say 256 KB.

</details>

---

### 15. Step Functions: Standard vs. Express workflows

<details>
<summary>Answer</summary>

| | **Standard** | **Express** |
|---|---|---|
| Duration | Up to 1 year | Up to 5 minutes |
| Clue | Long, durable workflows | Very high-volume short workflows |

**Asynchronous Express** may run a workflow more than once (**at least once**), so design retries safely. **Synchronous Express** is **at most once**.

</details>

---

### 16. ECS task execution role vs. task role

<details>
<summary>Answer</summary>

- **Task execution role:** lets ECS set up the task, such as pulling images, sending logs and retrieving injected secrets.
- **Task role:** AWS permissions used by the **application code** in the task.

</details>

---

### 17. CloudFormation safety features

<details>
<summary>Answer</summary>

| Feature | Job |
|---|---|
| **Change set** | Preview changes |
| **Drift detection** | Find supported manual differences |
| **Termination protection** | Block whole-stack deletion while enabled |
| **Stack policy** | Protect resources during stack updates |
| **DeletionPolicy** | Control resource handling on deletion |
| **UpdateReplacePolicy** | Control old resource handling on replacement |

</details>

---

### 18. RPO vs. RTO

<details>
<summary>Answer</summary>

- **RPO:** how much recent **data loss** is acceptable, measured in time.
- **RTO:** how long the **service can be down**.

Example: lose no more than 5 minutes of data; recover within 1 hour.

</details>

---

### 19. Disaster recovery strategies

<details>
<summary>Answer</summary>

| Strategy | What's ready? |
|---|---|
| **Backup and restore** | Backups; rebuild later |
| **Pilot light** | Critical data and core setup; more action needed before serving |
| **Warm standby** | Smaller working copy that can serve |
| **Multi-site active/active** | Multiple locations serving users |

Generally, faster recovery costs more. Keep backups even when replicating.

</details>

---

### 20. The 7 Rs of migration

<details>
<summary>Answer</summary>

| R | Meaning |
|---|---|
| **Rehost** | Lift and shift |
| **Relocate** | Move a platform with little change |
| **Replatform** | Small optimizations |
| **Repurchase** | Change to another product, often software as a service |
| **Refactor** | Redesign the application |
| **Retain** | Keep where it is for now |
| **Retire** | Turn off |

</details>

---

### 21. The six Well-Architected pillars

<details>
<summary>Answer</summary>

- **Operational Excellence:** run and improve.
- **Security:** protect.
- **Reliability:** work and recover.
- **Performance Efficiency:** use resources well for the job.
- **Cost Optimization:** get value for money.
- **Sustainability:** reduce environmental impact.

</details>
