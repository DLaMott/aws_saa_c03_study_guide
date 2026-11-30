# SAA-C03 Services 1/4: Analytics, Integration, Cost, Compute, Containers

Pick the right service for each scenario.

35 cards. Click **Answer** to reveal each one.

### 1. Run ad-hoc SQL directly on data in S3. Serverless, and you pay per TB scanned.

- **A.** Amazon Redshift
- **B.** Amazon Athena
- **C.** Amazon EMR
- **D.** AWS Glue

<details>
<summary>Answer</summary>

**B. Amazon Athena**

Athena is serverless SQL on S3 (Presto/Trino) and uses the Glue Data Catalog. Columnar formats like Parquet and partitioning cut cost and speed it up.

</details>

---

### 2. Find, subscribe to and use third-party data sets (financial, weather) in AWS.

- **A.** AWS Lake Formation
- **B.** Amazon AppFlow
- **C.** AWS Data Exchange
- **D.** AWS Glue Data Catalog

<details>
<summary>Answer</summary>

**C. AWS Data Exchange**

Data Exchange is a marketplace for third-party data that's delivered into S3 or through APIs.

</details>

---

### 3. An older service that schedules data movement and transformation between S3, RDS, DynamoDB and EMR.

- **A.** AWS Data Pipeline
- **B.** AWS DataSync
- **C.** AWS Step Functions
- **D.** Amazon Kinesis

<details>
<summary>Answer</summary>

**A. AWS Data Pipeline**

Data Pipeline is in maintenance mode. For new designs, AWS steers you to Glue, Step Functions or MWAA. It still shows up as an answer option.

</details>

---

### 4. Managed Hadoop/Spark/Hive clusters for big data processing, where you need control over the cluster.

- **A.** AWS Glue
- **B.** Amazon EMR
- **C.** Amazon Athena
- **D.** AWS Batch

<details>
<summary>Answer</summary>

**B. Amazon EMR**

EMR runs the big-data frameworks on EC2, EKS or Serverless. Spot instances work well for task nodes.

</details>

---

### 5. Serverless ETL with crawlers that discover schemas and fill a central Data Catalog.

- **A.** Amazon EMR
- **B.** AWS Data Pipeline
- **C.** AWS Glue
- **D.** Amazon Redshift

<details>
<summary>Answer</summary>

**C. AWS Glue**

Glue covers ETL jobs (Spark), crawlers and the Data Catalog. Choose it for "serverless ETL" or "catalog the data in S3".

</details>

---

### 6. Run real-time analytics (Apache Flink or SQL) on streaming data.

- **A.** Amazon Data Firehose
- **B.** Amazon Managed Service for Apache Flink
- **C.** Amazon Athena
- **D.** Amazon SQS

<details>
<summary>Answer</summary>

**B. Amazon Managed Service for Apache Flink**

The Kinesis family: Data Streams ingests in real time with custom consumers. Firehose delivers to S3, Redshift or OpenSearch. Managed Service for Apache Flink (formerly Kinesis Data Analytics) analyzes the stream.

</details>

---

### 7. Build a data lake on S3 with central row- and column-level permissions for Athena, Redshift and EMR.

- **A.** AWS Lake Formation
- **B.** S3 bucket policies
- **C.** AWS Glue
- **D.** Amazon Macie

<details>
<summary>Answer</summary>

**A. AWS Lake Formation**

Lake Formation sits on top of Glue and adds fine-grained access control for the data lake.

</details>

---

### 8. Move an existing on-premises Apache Kafka workload to AWS with no code changes.

- **A.** Amazon Kinesis Data Streams
- **B.** Amazon MQ
- **C.** Amazon MSK
- **D.** Amazon SQS

<details>
<summary>Answer</summary>

**C. Amazon MSK**

MSK is managed Kafka. If the question says Kafka, choose MSK. Kinesis would mean rewriting the producers and consumers.

</details>

---

### 9. Full-text search and log analytics with dashboards (the ELK stack).

- **A.** Amazon OpenSearch Service
- **B.** Amazon Athena
- **C.** Amazon CloudWatch
- **D.** Amazon Redshift

<details>
<summary>Answer</summary>

**A. Amazon OpenSearch Service**

OpenSearch (formerly Elasticsearch) handles search, log analytics and OpenSearch Dashboards. Firehose can feed data into it.

</details>

---

### 10. Interactive business-intelligence dashboards for business users.

- **A.** Amazon Managed Grafana
- **B.** Amazon Quick (formerly QuickSight)
- **C.** AWS Cost Explorer
- **D.** Amazon OpenSearch Dashboards

<details>
<summary>Answer</summary>

**B. Amazon Quick (formerly QuickSight)**

QuickSight is now part of Amazon Quick. It's serverless BI and reads from Athena, Redshift, S3 and RDS. Grafana is for operational metrics.

</details>

---

### 11. A petabyte-scale data warehouse for complex analytical (OLAP) queries, which can also query S3 directly.

- **A.** Amazon Aurora
- **B.** Amazon DynamoDB
- **C.** Amazon Redshift (with Spectrum)
- **D.** Amazon RDS

<details>
<summary>Answer</summary>

**C. Amazon Redshift (with Spectrum)**

Redshift is columnar OLAP. Spectrum queries S3 without loading the data first. For disaster recovery, use cross-Region snapshot copy. Analytics means Redshift; transactions (OLTP) mean RDS or Aurora.

</details>

---

### 12. Move data from SaaS apps (Salesforce, Zendesk, ServiceNow) into S3 or Redshift without writing code.

- **A.** AWS DataSync
- **B.** Amazon AppFlow
- **C.** AWS Glue
- **D.** AWS Transfer Family

<details>
<summary>Answer</summary>

**B. Amazon AppFlow**

If the question names a SaaS source, the answer is AppFlow.

</details>

---

### 13. Route events from AWS services, SaaS partners and your own apps to targets using rules, and run cron schedules.

- **A.** Amazon SNS
- **B.** Amazon EventBridge
- **C.** AWS Step Functions
- **D.** Amazon SQS

<details>
<summary>Answer</summary>

**B. Amazon EventBridge**

EventBridge is an event bus with pattern-matching rules, plus Scheduler. It's the usual way to react to Health, ACM, Auto Scaling and Config events.

</details>

---

### 14. Migrate an on-premises ActiveMQ or RabbitMQ broker (AMQP, MQTT, STOMP) without rewriting the app.

- **A.** Amazon SQS
- **B.** Amazon MSK
- **C.** Amazon MQ
- **D.** Amazon SNS

<details>
<summary>Answer</summary>

**C. Amazon MQ**

Standard protocols with no rewrite means Amazon MQ. For new cloud-native apps, use SQS or SNS.

</details>

---

### 15. Push one message to many subscribers at once (SQS queues, Lambda, email, SMS).

- **A.** Amazon SNS
- **B.** Amazon SQS
- **C.** Amazon Kinesis
- **D.** Amazon MQ

<details>
<summary>Answer</summary>

**A. Amazon SNS**

SNS is push pub/sub. The SNS-to-multiple-SQS fan-out pattern decouples consumers that process the same event independently.

</details>

---

### 16. Decouple a producer from a slow consumer and buffer spikes. Messages that keep failing should be set aside.

- **A.** SNS with retries
- **B.** SQS with a dead-letter queue
- **C.** EventBridge
- **D.** Step Functions

<details>
<summary>Answer</summary>

**B. SQS with a dead-letter queue**

SQS is a pull-based buffer, and a DLQ catches messages that fail repeatedly. An ASG can scale on queue depth (ApproximateNumberOfMessages).

</details>

---

### 17. Orchestrate a multi-step workflow with branching, retries, waits and a human approval step.

- **A.** AWS Step Functions
- **B.** Amazon EventBridge
- **C.** Amazon SQS
- **D.** AWS Lambda alone

<details>
<summary>Answer</summary>

**A. AWS Step Functions**

Step Functions is a serverless state machine. Standard workflows can run up to a year, which gets around Lambda's 15-minute limit.

ℹ️ Since 19 Nov 2026, on-demand Lambda can run up to **30 minutes**. Exam questions are likely to still use **15**.

</details>

---

### 18. Get an alert when forecasted spend will go over $5,000 this month, and optionally take an action automatically.

- **A.** AWS Cost Explorer
- **B.** AWS Budgets
- **C.** AWS Cost and Usage Report
- **D.** AWS Compute Optimizer

<details>
<summary>Answer</summary>

**B. AWS Budgets**

Budgets handles thresholds and alerts on actual or forecasted cost and usage, and Budget Actions can apply SCPs or IAM policies or stop instances.

</details>

---

### 19. Get the most detailed hourly, line-item billing data delivered to S3 so you can query it with Athena.

- **A.** AWS Cost and Usage Report
- **B.** AWS Cost Explorer
- **C.** AWS Budgets
- **D.** AWS Billing Dashboard

<details>
<summary>Answer</summary>

**A. AWS Cost and Usage Report**

CUR (now part of Data Exports) is the most granular billing data. Cost Explorer is for visual analysis and forecasts.

</details>

---

### 20. Visualize the last 12 months of spending by service and tag, and get Savings Plan recommendations.

- **A.** AWS Budgets
- **B.** AWS Cost Explorer
- **C.** AWS Trusted Advisor
- **D.** AWS Cost and Usage Report

<details>
<summary>Answer</summary>

**B. AWS Cost Explorer**

Cost Explorer shows charts, filters, forecasts, and RI/SP recommendations. Turn on cost allocation tags so you can break costs down by team.

</details>

---

### 21. A 1- or 3-year commitment that still applies if you change instance family or Region, or move to Fargate or Lambda.

- **A.** EC2 Instance Savings Plan
- **B.** Standard Reserved Instance
- **C.** Compute Savings Plan
- **D.** Spot Instances

<details>
<summary>Answer</summary>

**C. Compute Savings Plan**

A Compute SP is the most flexible and covers EC2, Fargate and Lambda. An EC2 Instance SP is locked to one family and Region in exchange for a bigger discount.

</details>

---

### 22. Run thousands of containerized batch jobs with managed queues and compute that scales automatically, including Spot.

- **A.** AWS Lambda
- **B.** AWS Batch
- **C.** Amazon EMR
- **D.** AWS Step Functions

<details>
<summary>Answer</summary>

**B. AWS Batch**

Batch is for long-running jobs and HPC-style batch work beyond Lambda's 15 minutes. It provisions EC2 or Fargate for you.

ℹ️ Since 19 Nov 2026, on-demand Lambda can run up to **30 minutes**. Exam questions are likely to still use **15**.

</details>

---

### 23. Bring-your-own licenses tied to physical sockets or cores, with visibility into the underlying server.

- **A.** Dedicated Instances
- **B.** Dedicated Hosts
- **C.** Reserved Instances
- **D.** Spot Instances

<details>
<summary>Answer</summary>

**B. Dedicated Hosts**

Dedicated Hosts give socket- and core-level visibility for BYOL. Dedicated Instances only guarantee hardware that isn't shared with other customers.

</details>

---

### 24. Pause an instance as an ASG scales in so you can pull its logs or run a script before it's terminated.

- **A.** Termination policy
- **B.** Lifecycle hook (Terminating:Wait)
- **C.** Cooldown period
- **D.** Instance scale-in protection

<details>
<summary>Answer</summary>

**B. Lifecycle hook (Terminating:Wait)**

A lifecycle hook triggers an EventBridge rule, which runs Lambda or SSM to do the work, and then the instance continues terminating. Hooks also exist for launch (Pending:Wait).

</details>

---

### 25. Developers upload code and AWS handles capacity, load balancing, scaling and monitoring for them.

- **A.** AWS CloudFormation
- **B.** Amazon ECS
- **C.** AWS Elastic Beanstalk
- **D.** AWS Proton

<details>
<summary>Answer</summary>

**C. AWS Elastic Beanstalk**

Beanstalk is a PaaS: you upload code and it builds the environment. It supports blue/green deployments by swapping environment URLs.

</details>

---

### 26. Run AWS infrastructure and APIs in your own data center for low latency or data-residency requirements.

- **A.** AWS Wavelength
- **B.** AWS Local Zones
- **C.** AWS Outposts
- **D.** VMware Cloud on AWS

<details>
<summary>Answer</summary>

**C. AWS Outposts**

Outposts are racks managed by AWS in your facility. Local Zones put AWS infrastructure near a metro area. Wavelength puts it inside 5G carrier networks.

</details>

---

### 27. Find and deploy pre-built serverless applications that other people have published.

- **A.** AWS Service Catalog
- **B.** AWS Serverless Application Repository
- **C.** AWS Marketplace
- **D.** Amazon ECR

<details>
<summary>Answer</summary>

**B. AWS Serverless Application Repository**

SAR hosts published SAM applications you can deploy as they are. Service Catalog is a set of products your own organization has approved.

</details>

---

### 28. Move vSphere workloads to AWS and keep using the same VMware tools and skills.

- **A.** AWS Application Migration Service
- **B.** VMware Cloud on AWS
- **C.** AWS Outposts
- **D.** AWS Elastic Beanstalk

<details>
<summary>Answer</summary>

**B. VMware Cloud on AWS**

VMware Cloud on AWS runs the VMware SDDC on AWS bare metal. MGN rehosts servers as native EC2 instances instead.

</details>

---

### 29. Ultra-low latency for mobile users by running compute at the edge of telecom 5G networks.

- **A.** AWS Local Zones
- **B.** Amazon CloudFront
- **C.** AWS Wavelength
- **D.** AWS Outposts

<details>
<summary>Answer</summary>

**C. AWS Wavelength**

If the question says 5G or carrier network, choose Wavelength. EKS node groups can run in Wavelength Zones.

</details>

---

### 30. A private registry for Docker images, with vulnerability scanning and replication across Regions.

- **A.** Amazon ECR
- **B.** Amazon ECS
- **C.** AWS CodeArtifact
- **D.** Amazon S3

<details>
<summary>Answer</summary>

**A. Amazon ECR**

ECR stores the images. ECS and EKS run them.

</details>

---

### 31. AWS's own container orchestrator, which runs tasks on EC2 or Fargate and gives each task its own IAM role.

- **A.** Amazon EKS
- **B.** Amazon ECS
- **C.** AWS Batch
- **D.** AWS App Runner

<details>
<summary>Answer</summary>

**B. Amazon ECS**

ECS is the simpler, AWS-native option. Choose EKS only if the question mentions Kubernetes. Task roles give each task its own permissions.

</details>

---

### 32. Run ECS tasks on your own on-premises servers, managed from the AWS ECS control plane.

- **A.** ECS Anywhere
- **B.** EKS Anywhere
- **C.** AWS Outposts
- **D.** EKS Distro

<details>
<summary>Answer</summary>

**A. ECS Anywhere**

ECS Anywhere registers external instances using the SSM agent. You provide the hardware and the control plane stays in AWS.

</details>

---

### 33. A managed Kubernetes control plane in AWS.

- **A.** Amazon ECS
- **B.** Amazon EKS
- **C.** EKS Distro
- **D.** AWS Fargate

<details>
<summary>Answer</summary>

**B. Amazon EKS**

For EKS scaling, use Karpenter or Cluster Autoscaler for nodes and the Horizontal Pod Autoscaler for pods. Use IRSA or Pod Identity to give pods IAM roles.

</details>

---

### 34. Create and run Kubernetes clusters on your own on-premises infrastructure, with optional AWS support.

- **A.** ECS Anywhere
- **B.** EKS Anywhere
- **C.** Amazon EKS on Outposts
- **D.** EKS Distro

<details>
<summary>Answer</summary>

**B. EKS Anywhere**

With EKS Anywhere, both the control plane and the workers run on-premises and you manage them. It's built on EKS Distro.

</details>

---

### 35. The open-source Kubernetes distribution that EKS uses, which you can run and manage yourself anywhere.

- **A.** EKS Anywhere
- **B.** EKS Distro
- **C.** Amazon EKS
- **D.** ECS Anywhere

<details>
<summary>Answer</summary>

**B. EKS Distro**

EKS Distro is just the binaries, with no tooling. EKS Anywhere adds cluster lifecycle tooling, and Amazon EKS is fully managed in AWS.

</details>

---
