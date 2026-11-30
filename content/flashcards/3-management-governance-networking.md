# SAA-C03 Services 3/4: Management, Governance & Networking

Pick the right service for each scenario.

28 cards. Click **Answer** to reveal each one.

### 1. Set up scaling for EC2 ASGs, ECS services, DynamoDB tables and Aurora replicas together from one place.

- **A.** EC2 Auto Scaling
- **B.** AWS Auto Scaling (scaling plans)
- **C.** AWS Compute Optimizer
- **D.** CloudWatch alarms

<details>
<summary>Answer</summary>

**B. AWS Auto Scaling (scaling plans)**

AWS Auto Scaling covers many resource types. EC2 Auto Scaling covers only EC2 groups.

</details>

---

### 2. What's the right way to give the AWS CLI on an EC2 instance permission to write to S3?

- **A.** Run aws configure with an IAM user's access keys
- **B.** Attach an IAM role (instance profile) to the instance
- **C.** Store the keys in user data
- **D.** Use the root account keys

<details>
<summary>Answer</summary>

**B. Attach an IAM role (instance profile) to the instance**

Roles give the instance temporary credentials that rotate automatically. Long-lived access keys on an instance are always the wrong answer.

</details>

---

### 3. Deploy the same CloudFormation stack to 40 accounts in 3 Regions from one place.

- **A.** Nested stacks
- **B.** CloudFormation StackSets
- **C.** Change sets
- **D.** AWS Service Catalog

<details>
<summary>Answer</summary>

**B. CloudFormation StackSets**

StackSets deploy across accounts and Regions. Change sets preview changes before you apply them. DeletionPolicy: Retain keeps a resource when the stack is deleted. Every template must have a Resources section.

</details>

---

### 4. Find out who deleted a security group yesterday, and from which IP.

- **A.** AWS Config
- **B.** AWS CloudTrail
- **C.** VPC Flow Logs
- **D.** CloudWatch metrics

<details>
<summary>Answer</summary>

**B. AWS CloudTrail**

CloudTrail records who called which API, when, and from where. Use an organization trail for every account. Log files are encrypted with SSE-S3 by default, and you can turn on log file integrity validation.

</details>

---

### 5. You need to alarm on EC2 memory and disk-space usage. What's missing?

- **A.** Detailed monitoring
- **B.** The CloudWatch agent installed on the instance
- **C.** X-Ray
- **D.** Nothing; these are default metrics

<details>
<summary>Answer</summary>

**B. The CloudWatch agent installed on the instance**

By default CloudWatch only sees the hypervisor's view: CPU, network and disk I/O. Memory and disk space need the agent. Alarm actions can stop, terminate, reboot or recover an instance.

</details>

---

### 6. Right-size over-provisioned EC2 instances, EBS volumes and Lambda functions based on their actual utilization.

- **A.** AWS Cost Explorer
- **B.** AWS Compute Optimizer
- **C.** AWS Budgets
- **D.** AWS Trusted Advisor

<details>
<summary>Answer</summary>

**B. AWS Compute Optimizer**

Compute Optimizer uses ML-based right-sizing recommendations drawn from CloudWatch history.

</details>

---

### 7. Track configuration changes to resources over time and flag any that break compliance rules (for example, unencrypted volumes).

- **A.** AWS CloudTrail
- **B.** AWS Config
- **C.** Amazon Inspector
- **D.** AWS Security Hub

<details>
<summary>Answer</summary>

**B. AWS Config**

Config records what a resource looks like and how that changed. It has managed rules, conformance packs and SSM remediation.

</details>

---

### 8. Set up a well-architected multi-account landing zone with guardrails (controls) quickly.

- **A.** AWS Organizations alone
- **B.** AWS Control Tower
- **C.** AWS Service Catalog
- **D.** AWS Firewall Manager

<details>
<summary>Answer</summary>

**B. AWS Control Tower**

Control Tower sits on top of Organizations, SCPs, Config and IAM Identity Center. It includes Account Factory and preventive and detective controls.

</details>

---

### 9. Get notified about AWS scheduled maintenance or retirement events that affect your specific EC2 instances.

- **A.** CloudWatch status-check alarm
- **B.** An EventBridge rule on AWS Health events, sending to SNS
- **C.** CloudTrail
- **D.** Trusted Advisor

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. An EventBridge rule on AWS Health events, sending to SNS**

The Health Dashboard shows events for your own resources. EventBridge can act on them automatically.

</details>

---

### 10. Enforce a limit of 50 Windows Server licenses (counted by vCPU) across EC2 launches.

- **A.** AWS Resource Access Manager
- **B.** AWS License Manager with a hard limit
- **C.** AWS Service Catalog
- **D.** AWS Config

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. AWS License Manager with a hard limit**

License Manager tracks license rules (vCPUs, cores, sockets, instances) and can block launches when you go over the limit.

</details>

---

### 11. Managed dashboards for operational metrics, logs and traces pulled from CloudWatch, Prometheus and X-Ray.

- **A.** Amazon Quick
- **B.** Amazon Managed Grafana
- **C.** CloudWatch dashboards only
- **D.** OpenSearch Dashboards

<details>
<summary>Answer</summary>

**B. Amazon Managed Grafana**

Grafana means operational dashboards across several data sources. Quick (QuickSight) means business BI.

</details>

---

### 12. Monitor container workloads on EKS with PromQL queries, without running your own Prometheus servers.

- **A.** Amazon Managed Service for Prometheus
- **B.** CloudWatch Container Insights
- **C.** AWS X-Ray
- **D.** Amazon Managed Grafana

<details>
<summary>Answer</summary>

**A. Amazon Managed Service for Prometheus**

Managed Prometheus stores and queries the metrics. Grafana usually displays them.

</details>

---

### 13. Which access method has humans sign in with a password and MFA, rather than with programmatic access keys?

- **A.** AWS CLI
- **B.** AWS SDK
- **C.** AWS Management Console
- **D.** CloudFormation

<details>
<summary>Answer</summary>

**C. AWS Management Console**

Console users sign in with a password and MFA, or through Identity Center SSO. CLI and SDK use access keys or role credentials. Turn on MFA for root and lock the root account away.

</details>

---

### 14. Centrally manage many accounts, get one bill with volume discounts, and restrict which services accounts can use.

- **A.** AWS Organizations
- **B.** IAM Identity Center
- **C.** AWS Control Tower
- **D.** AWS RAM

<details>
<summary>Answer</summary>

**A. AWS Organizations**

Organizations gives you OUs, SCPs, consolidated billing, and shared RI and Savings Plan discounts.

</details>

---

### 15. A platform team gives developers standard templates for deploying container and serverless services.

- **A.** AWS Proton
- **B.** Elastic Beanstalk
- **C.** AWS Serverless Application Repository
- **D.** CodePipeline

<details>
<summary>Answer</summary>

**A. AWS Proton**

Proton manages environment and service templates that platform teams own. It's rarely the answer, but it shows up as a distractor.

⚠️ **Retired:** AWS Proton support ended on 7 Oct 2026. It was still on the SAA-C03 in-scope list (guide version 1.1, Oct 2026), so you should recognize it.

</details>

---

### 16. Let users launch only IT-approved CloudFormation products (for example, a pre-approved EMR cluster) without broad IAM permissions.

- **A.** AWS Service Catalog
- **B.** AWS Proton
- **C.** SCPs
- **D.** AWS Marketplace

<details>
<summary>Answer</summary>

**A. AWS Service Catalog**

Service Catalog uses portfolios and products with launch constraints, so users don't need permissions on the underlying resources.

</details>

---

### 17. Get shell access to private EC2 instances with no SSH keys, no bastion host and no open port 22, and log every session.

- **A.** EC2 Instance Connect
- **B.** Systems Manager Session Manager
- **C.** A bastion host
- **D.** Client VPN

<details>
<summary>Answer</summary>

**B. Systems Manager Session Manager**

Systems Manager includes Session Manager, Run Command (run commands across a fleet), Patch Manager, Parameter Store, Automation and Maintenance Windows.

</details>

---

### 18. Review a workload against AWS best practices for its six pillars and track the risks found.

- **A.** AWS Trusted Advisor
- **B.** AWS Well-Architected Tool
- **C.** AWS Security Hub
- **D.** AWS Config

<details>
<summary>Answer</summary>

**B. AWS Well-Architected Tool**

The six pillars are Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization and Sustainability.

</details>

---

### 19. Remote employees need secure access to resources in a VPC from their laptops.

- **A.** Site-to-Site VPN
- **B.** AWS Client VPN
- **C.** Direct Connect
- **D.** Transit Gateway

<details>
<summary>Answer</summary>

**B. AWS Client VPN**

Client VPN connects individual users (OpenVPN-based). Site-to-Site VPN connects whole networks.

</details>

---

### 20. Paying subscribers need access to many private video files through CloudFront, without changing any URLs.

- **A.** Signed URLs
- **B.** Signed cookies
- **C.** Geo restriction
- **D.** S3 presigned URLs

<details>
<summary>Answer</summary>

**B. Signed cookies**

A signed URL covers one file. Signed cookies cover many files without changing their URLs.

</details>

---

### 21. Is AWS Direct Connect traffic encrypted by default?

- **A.** Yes, always
- **B.** No. Run a Site-to-Site VPN over it (or use MACsec)
- **C.** Only through a public VIF
- **D.** Only with a Transit Gateway

<details>
<summary>Answer</summary>

**B. No. Run a Site-to-Site VPN over it (or use MACsec)**

DX is private and consistent but not encrypted. It takes weeks to provision, so use VPN as the quick option or as a backup. For resiliency, use two DX connections at different locations.

</details>

---

### 22. Backend instances behind an ALB need the original client IP address.

- **A.** Enable proxy protocol on the ALB
- **B.** Read the X-Forwarded-For header
- **C.** Use sticky sessions
- **D.** Switch to an internal ALB

<details>
<summary>Answer</summary>

**B. Read the X-Forwarded-For header**

The ALB passes the client IP in X-Forwarded-For. An NLB can keep the client IP itself. Sticky sessions keep a user on the same target.

</details>

---

### 23. Users around the world reach a single-Region TCP app with poor performance, and corporate firewalls must allowlist fixed IPs.

- **A.** CloudFront
- **B.** AWS Global Accelerator
- **C.** Route 53 geolocation routing
- **D.** An Elastic IP on the ALB

<details>
<summary>Answer</summary>

**B. AWS Global Accelerator**

Global Accelerator gives you 2 static anycast IPs and routes traffic over the AWS backbone, with failover between endpoints. You can't attach Elastic IPs to an ALB.

</details>

---

### 24. Expose your service privately to hundreds of customer VPCs, which may have overlapping CIDRs, without peering.

- **A.** VPC peering
- **B.** AWS PrivateLink (endpoint service behind an NLB)
- **C.** Transit Gateway
- **D.** A public ALB

<details>
<summary>Answer</summary>

**B. AWS PrivateLink (endpoint service behind an NLB)**

With PrivateLink, consumers create interface endpoints. It's one-way and works with overlapping CIDRs.

</details>

---

### 25. Show content only to users in specific countries because of licensing.

- **A.** Latency routing
- **B.** Geolocation routing
- **C.** Geoproximity routing
- **D.** Weighted routing

<details>
<summary>Answer</summary>

**B. Geolocation routing**

Geolocation routes by where the user is. Geoproximity routes by distance and can be skewed with bias. Latency picks the fastest Region. Weighted splits traffic by percentage (canary releases). Failover is active-passive with health checks. Multivalue returns several healthy IPs.

</details>

---

### 26. Connect a data center to a VPC securely within a day, as cheaply as possible.

- **A.** Direct Connect
- **B.** Site-to-Site VPN
- **C.** Client VPN
- **D.** VPC peering

<details>
<summary>Answer</summary>

**B. Site-to-Site VPN**

Site-to-Site VPN uses IPsec over the internet, with a virtual private gateway or TGW on the AWS side and a customer gateway on yours. It's quick to set up and a common backup for DX.

</details>

---

### 27. Connect 200 VPCs and on-premises networks through one hub, with transitive routing.

- **A.** Full-mesh VPC peering
- **B.** AWS Transit Gateway
- **C.** PrivateLink
- **D.** Virtual private gateway

<details>
<summary>Answer</summary>

**B. AWS Transit Gateway**

TGW is a regional hub. Peer TGWs across Regions, attach VPN and DX, and share it across accounts with RAM.

</details>

---

### 28. Capture which IP addresses are talking to an ENI, and whether the traffic was accepted or rejected.

- **A.** CloudTrail
- **B.** VPC Flow Logs
- **C.** Traffic Mirroring
- **D.** GuardDuty

<details>
<summary>Answer</summary>

**B. VPC Flow Logs**

Flow Logs record metadata (IPs, ports, accept or reject) and send it to CloudWatch Logs or S3. Traffic Mirroring copies the full packets.

</details>

---
