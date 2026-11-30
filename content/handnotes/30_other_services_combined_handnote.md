# Other AWS Services - Handnote 📝

## 🏗️ AWS CLOUDFORMATION

### What is CloudFormation?
- **Infrastructure as Code**: Declarative infrastructure definition
- **Purpose**: Deploy and manage AWS resources
- **Format**: YAML or JSON templates
- **Scope**: AWS-only (native service)

### Benefits
- ✅ **Infrastructure as Code**: Version control, code review
- ✅ **Cost Management**: Tagged resources, easy cost tracking
- ✅ **Automation**: Delete/recreate for cost savings
- ✅ **Dependency Management**: Automatic ordering
- ✅ **Reusability**: Templates across environments/regions

### Key Concepts
- **Stack**: Collection of resources from template
- **Template**: YAML/JSON definition
- **Change Sets**: Preview changes before applying
- **Service Role**: IAM role for CloudFormation operations
- **iam:PassRole**: Required permission to use service roles

### CloudFormation vs Terraform
- **CloudFormation**: AWS-native, deep AWS integration
- **Terraform**: Multi-cloud, more flexible
- **Choose CloudFormation**: AWS-only environments

---

## 📧 AMAZON SES (SIMPLE EMAIL SERVICE)

### What is SES?
- **Email Service**: Send transactional and marketing emails
- **Cost-Effective**: Pay per email sent
- **Features**:
  - ✅ High deliverability
  - ✅ Bounce/complaint handling
  - ✅ Reputation management

### Use Cases
- Transactional emails (order confirmations)
- Marketing campaigns
- Automated notifications

---

## 📱 AMAZON PINPOINT

### What is Pinpoint?
- **Customer Engagement**: Multi-channel messaging
- **Channels**: Email, SMS, push notifications
- **Features**:
  - ✅ User segmentation
  - ✅ Campaign management
  - ✅ Analytics
- ⚠️ **End of support**: 30 Oct 2026 (closed to new customers May 2025). SMS/voice/push → AWS End User Messaging; email → SES

### Use Cases
- Marketing campaigns
- User notifications
- Customer engagement

---

## ⚙️ AWS SYSTEMS MANAGER (SSM)

### SSM Session Manager
- **Purpose**: Secure shell access without SSH keys
- **Benefits**:
  - ✅ No SSH keys needed
  - ✅ No open ports (22)
  - ✅ CloudTrail logging
- **Requirements**: SSM Agent, IAM role

### SSM Run Command
- **Purpose**: Execute commands on EC2 instances
- **Use Case**: Configuration management, patching

### Patch Manager
- **Purpose**: Automate patching across instances
- **Features**: Schedule patches, compliance reporting

### Maintenance Windows
- **Purpose**: Schedule maintenance tasks
- **Use Case**: Patching, updates during off-hours

### Automation
- **Purpose**: Automate operational tasks
- **Use Case**: Instance management, backups

---

## 💰 AWS COST EXPLORER

### What is Cost Explorer?
- **Cost Visualization**: Analyze AWS costs and usage
- **Features**:
  - ✅ Cost trends
  - ✅ Forecasts
  - ✅ Filtering by service, tag, etc.
- **Time Range**: 13 months of history by default (38 months opt-in); forecast up to 18 months (was 12 months before Nov 2025)

---

## 🚨 AWS COST ANOMALY DETECTION

### What is Cost Anomaly Detection?
- **Purpose**: Detect unusual spending patterns
- **Features**:
  - ✅ Automatic detection
  - ✅ Alerts via SNS
  - ✅ Root cause analysis
- **Use Case**: Identify unexpected cost increases

---

## 🏢 AWS OUTPOSTS

### What is Outposts?
- **Purpose**: Extend AWS to on-premises data center
- **Features**:
  - ✅ Same AWS services on-premises
  - ✅ Managed by AWS
  - ✅ Hybrid cloud
- **Use Cases**:
  - Low latency requirements
  - Data residency
  - Migration path

---

## 📦 AWS BATCH

### What is AWS Batch?
- **Purpose**: Run batch computing workloads
- **Features**:
  - ✅ Automatic scaling
  - ✅ Job scheduling
  - ✅ Multiple compute environments
- **Use Cases**:
  - Data processing
  - ETL jobs
  - Scientific computing

---

## 🔄 AMAZON APPFLOW

### What is AppFlow?
- **Purpose**: Integrate SaaS applications with AWS
- **Features**:
  - ✅ No code integration
  - ✅ Bidirectional data flow
  - ✅ Transformations
- **Connectors**: Salesforce, Slack, ServiceNow, etc.

---

## 🚀 AWS AMPLIFY

### What is Amplify?
- **Purpose**: Build and deploy web/mobile applications
- **Features**:
  - ✅ Hosting
  - ✅ CI/CD
  - ✅ Backend services
- **Use Cases**: React, Vue, Angular, mobile apps

---

## ⏰ INSTANCE SCHEDULER ON AWS

### What is Instance Scheduler?
- **Purpose**: Automatically start/stop EC2/RDS instances
- **Features**:
  - ✅ Schedule-based automation
  - ✅ Cost optimization
  - ✅ Tag-based targeting
- **Use Case**: Stop dev/test instances during off-hours



## 📄 TEMPLATE BASICS

| Template section | Job |
|---|---|
| **Resources** | What to create. **The only required section** |
| **Parameters** | Values supplied at deployment, such as environment name |
| **Mappings** | Fixed lookup table, such as a value per Region |
| **Conditions** | Create or configure something only in some cases, such as production |
| **Outputs** | Values to show after deployment or share with other stacks |

| Function | Plain meaning |
|---|---|
| `!Ref` | Get a parameter value or a resource's reference value |
| `!GetAtt` | Get a particular property returned by a resource |
| `!Sub` | Insert values into text |
| `!FindInMap` | Look up a value in Mappings |

---

## 🧱 CLOUDFORMATION FEATURES
- **Change sets** = preview; **Drift detection** = manual changes
- **StackSets** = many accounts and Regions
- **DeletionPolicy** = Delete, Retain, RetainExceptOnCreate, Snapshot (RDS clusters and standalone DB instances default to **Snapshot**)
- **UpdateReplacePolicy** = protects replaced resources
- **Stack policy** = protects resources during updates
- **Export + Fn::ImportValue** = share values (same account and Region)
- **CDK** = code that deploys through CloudFormation (**out of exam scope**)

### Safety and Reuse
- **Create fails:** by default, CloudFormation **rolls the stack back** and deletes what it created (subject to retention settings). You can choose to **keep successful resources** to troubleshoot. ℹ️ The newer **express mode** turns rollback off by default.
- **Termination protection:** blocks **deleting the whole stack**. It's off by default.
- **Stack policy:** protects resources during **stack updates**. Once set, updates are **denied unless allowed**. It doesn't stop changes made directly to a resource.
- **Drift detection:** **finds** differences; it **doesn't fix** them. It checks supported resources and properties you **set explicitly** in the template or parameters.
- **Nested stacks:** reuse a common pattern as part of a **parent stack**.
- **Export + `Fn::ImportValue`:** share values between stacks. ⚠️ You can't change an export or delete its stack while it's imported. ℹ️ The newer `Fn::GetStackOutput` can also cross accounts and Regions.
- **CreationPolicy + `cfn-signal`:** wait for a success signal, such as **EC2 software setup finishing**, before marking creation complete. A failure or timeout fails creation.

### CloudFormation Exam Clues

| Clue in the question | Choose |
|---|---|
| Review changes **before** an update | **Change set** |
| Find changes made **outside CloudFormation** | **Drift detection** |
| Prevent accidental **stack deletion** | **Termination protection** |
| Protect a database during **stack updates** | **Stack policy** |
| Keep a database after stack deletion | **DeletionPolicy: Retain** (or **Snapshot** for a final backup only) |
| Keep the old resource when an update replaces it | **UpdateReplacePolicy: Retain** |
| One template across **accounts and Regions** | **StackSets** |
| Reuse a network pattern within larger templates | **Nested stack** |
| Wait until instance setup **succeeds** | **CreationPolicy + cfn-signal** |

---

## 💵 BILLING TOOLS
- **Budgets** = alerts and actions (IAM policy, SCP, stop EC2/RDS)
- **Cost Explorer** = analyze and forecast
- **CUR** = most detailed data, in **S3** (query with Athena)
- **Cost Anomaly Detection** = unusual spend
- **Cost allocation tags** = cost per team (activate them)


### Choose by the Task

| The question asks you to... | Choose |
|---|---|
| **See and analyze** spend, filter it, or **forecast** | **Cost Explorer** |
| Get **Savings Plans or Reserved Instance** purchase recommendations | **Cost Explorer** |
| **Alert** on actual or forecast cost or usage crossing a limit | **AWS Budgets** |
| Run an automatic or approved **action** at a limit | **Budget actions** |
| Query **most detailed** billing data | **Cost and Usage Report** in S3 + **Athena** |
| Find **unexpected** spending | **Cost Anomaly Detection** |
| Find **over-provisioned** resources | **Compute Optimizer** |
| Show costs by **team or project** | **Cost allocation tags** |

### Billing Details

- **Cost allocation tags:** tag resources, then **activate** the tag keys in Billing. Allow time for them to appear. The management account can request a **backfill of up to 12 months**; it can't invent tags resources didn't have then.
- **Budgets aren't real time:** information updates **up to 3 times a day**.
- **Budget actions:** apply an **IAM policy or SCP**, or target specific **EC2 or RDS instances**.
- **Anomaly Detection:** machine learning finds unusual spend; you don't set a usual spending limit, but **alert subscriptions have thresholds** for which anomalies notify you.
- ℹ️ AWS now recommends **CUR 2.0** through **AWS Data Exports**. Exam questions may simply say **Cost and Usage Report**.

---

---

## 📍 EDGE LOCATIONS FOR COMPUTE
- **Outposts** = your data center
- **Local Zones** = near big cities
- **Wavelength** = carrier **5G** networks

---


## 🏛️ GOVERNANCE & OPTIMIZATION
- **Service Catalog** = approved products in portfolios; **launch constraint** role means users need less IAM access; **share portfolios** with accounts or an Organization (shared copies stay in sync)
- **Compute Optimizer** = rightsizing and idle resources (14 days; 93 with paid metrics)
- **AWS Auto Scaling plans** = scale EC2, ECS, DynamoDB, Aurora, Spot Fleet from one place
- **Health Dashboard** = AWS events affecting you → **EventBridge** → alert
- **Proton** = developer deployment templates; ⚠️ retired 7 Oct 2026 but on the exam list (v1.1)

---

## 🧩 OTHER EXAM SERVICES
- **Serverless Application Repository** = deploy and share SAM apps
- **Device Farm** = test on real mobile devices

---

---

## ⚠️ CRITICAL EXAM POINTS

1. **CloudFormation**: Infrastructure as Code, AWS-native
2. **Service Role**: IAM role for CloudFormation, requires iam:PassRole
3. **SES**: Email sending service, cost-effective
4. **Pinpoint**: Multi-channel customer engagement (⚠️ end of support 30 Oct 2026)
5. **SSM Session Manager**: Secure shell without SSH keys
6. **SSM Run Command**: Execute commands remotely
7. **Patch Manager**: Automated patching
8. **Cost Explorer**: Cost visualization and analysis
9. **Cost Anomaly Detection**: Unusual spending alerts
10. **Outposts**: AWS services on-premises
11. **Batch**: Batch computing workloads
12. **AppFlow**: SaaS integration with AWS
13. **Amplify**: Web/mobile app development platform
14. **Instance Scheduler**: Automated start/stop for cost savings

---

## 📋 QUICK REFERENCE

### Infrastructure as Code
- **CloudFormation**: AWS-native, YAML/JSON
- **Terraform**: Multi-cloud, HCL

### Cost Management
- **Cost Explorer**: Analyze costs
- **Cost Anomaly Detection**: Detect unusual spending
- **Instance Scheduler**: Stop instances to save costs

### Operations
- **SSM Session Manager**: Secure access
- **SSM Run Command**: Remote execution
- **Patch Manager**: Automated patching

### Integration
- **AppFlow**: SaaS integration
- **Amplify**: App development platform

---

*Last Updated: Based on AWS SAA-C03 Exam Guide*
