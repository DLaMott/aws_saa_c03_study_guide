# IAM Advanced - Handnote 📝

## 🏢 AWS ORGANIZATIONS

### What is Organizations?
- **Global Service**: Manage multiple AWS accounts
- **Structure**:
  - **Management Account**: Main account (root)
  - **Member Accounts**: Other accounts in organization
  - **One Organization**: Member accounts can only be in one organization

### Benefits
- ✅ **Consolidated Billing**: Single payment method
- ✅ **Pricing Benefits**: Aggregated usage = discounts
- ✅ **Shared Discounts**: Reserved Instances, Savings Plans across accounts
- ✅ **Account Automation**: API for account creation
- **Created** accounts get the **`OrganizationAccountAccessRole`** role (default name) automatically. **Invited** accounts don't; create the role yourself if you need it.
- ℹ️ Discount sharing can be **turned off** per account from the management account.

### Organizational Units (OUs)
- **Root OU**: Outermost OU (contains all accounts)
- **Sub-OUs**: Nested OUs for organization
- **Organization Methods**:
  1. Business units (Sales, Finance)
  2. Environment (Prod, Test, Dev)
  3. Project-based

### Service Control Policies (SCPs)
- **Purpose**: Restrict what users/roles can do in accounts
- **Scope**: Applied to the root, OUs or accounts
- ⚠️ SCPs **never grant permissions**. They set the **maximum**; the identity still needs an allow from a permissions policy.
- Affect users and roles in member accounts, **including the root user** (AWS lists a few exceptions) and **delegated administrator** accounts.
- **Don't** restrict the **management account** or **service-linked roles**. Keep workloads out of the management account.
- **Don't** restrict principals from **outside the organization**, even when your resource policy grants them access.
- **Admin in a member account but "Access Denied"** → check the **SCPs** (and other policies that can deny).
- **RCPs (resource control policies):** limit the maximum access to **resources** of supported services in member accounts, including requests from **outside** the organization. They also grant nothing.
- ⚠️ **Management Account**: SCPs do NOT apply (safety measure)
- **Inheritance**: Each OU in hierarchy must allow action
- **Types**:
  - **Deny List**: Allow all, deny specific services
  - **Allow List**: Allow only specific services

### Tag Policies
- **Purpose**: Enforce consistent tagging across accounts
- **Benefits**: Cost allocation, resource tracking, compliance
- Tag policies **standardize** tag keys and values. They **don't evaluate untagged resources**.
- To **require** a tag when someone creates a resource, use an **SCP** with a tag condition on supported actions.

---

## 🔐 IAM ADVANCED POLICIES

### Policy Types
- **Identity-Based**: Attached to users, groups, roles
- **Resource-Based**: Attached to resources (S3 bucket, KMS key)

### IAM Roles vs Resource-Based Policies

#### IAM Roles
- **Principal**: Assumes role
- **Permissions**: Defined in role's permission policy
- **Evaluation**: Only the role's permissions apply. The principal gives up its own permissions while it uses the role

#### Resource-Based Policies
- **Principal**: Specified in policy
- **Permissions**: Defined in resource policy
- **Evaluation**: Resource policy grants access directly

### Key Difference
- **Roles**: Principal must have permission to assume role
- **Resource Policies**: Can grant access to external principals

---

## 🛡️ IAM PERMISSION BOUNDARIES

### What are Permission Boundaries?
- **Maximum Permissions**: Set upper limit on permissions
- **Use Case**: Delegate administration without full access
- **How It Works**:
  - User gets permissions from: Identity policy + Permission boundary
  - **Effective permissions**: Intersection of both
- **Example**: User policy allows S3, boundary allows EC2 → User gets nothing

---

## 🔑 AWS IAM IDENTITY CENTER

### What is Identity Center?
- **SSO Service**: Single Sign-On for AWS and applications
- **Features**:
  - ✅ Centralized identity management
  - ✅ SSO to AWS accounts
  - ✅ SSO to business applications (SAML 2.0)
  - ✅ Multi-factor authentication (MFA)
- **Replaces**: AWS SSO (legacy name)

---

## 🏛️ AWS DIRECTORY SERVICES

### Microsoft Active Directory
- **Managed AD**: AWS Managed Microsoft AD
- **Use Case**: Windows workloads, Microsoft applications
- **Features**: Full AD compatibility, multi-AZ

### Simple AD
- **Basic AD**: Lightweight directory
- **Use Case**: Small applications, Linux workloads
- **Limitations**: No trust relationships

### AD Connector
- **Proxy**: Connects to on-premises AD
- **Use Case**: Hybrid environments
- **Note**: No directory in AWS, just proxy


⚠️ Simple AD is closed to new customers since **30 Jul 2026**.

---


### Compare the Directory Options

| | **AWS Managed Microsoft AD** | **AD Connector** | **Simple AD** |
|---|---|---|---|
| What it is | **Real Microsoft AD** in AWS | **Proxy** to your existing AD | **Samba**-based, AD-compatible |
| Directory data cached or stored in AWS | Yes | Redirects requests **without caching** directory information | Yes |
| **Trust** with other AD domains | **Yes** | Not a trusting directory; it connects to your AD | **No** |
| **MFA** | Yes, with a **RADIUS** server | Yes, with your **RADIUS** setup | **No** |
| **RDS for SQL Server** | **Yes** | **No** | **No** |
| **FSx for Windows** | **Yes** | **No** | **No** |
| **WorkSpaces** | Yes | Yes | Yes |
| **IAM Identity Center** | Yes | Yes | **No** |

### Directory Exam Clues
- "**Keep identities on premises**" for supported AWS applications → **AD Connector**.
- "**Full Microsoft AD** in AWS" or a **trust** with on-premises AD → **AWS Managed Microsoft AD**.
- **FSx for Windows** can use **AWS Managed Microsoft AD** or join your **self-managed AD** (with the required network connectivity). It **can't use AD Connector**.
- An AD **trust doesn't mean users are copied** into the AWS directory.
- AWS Managed Microsoft AD creates domain controllers in **two AZs**. **Multi-Region replication** needs the **Enterprise** edition.
- **Simple AD** is closed to new customers; recognize it in older questions.

---

---

## 🎛️ AWS CONTROL TOWER

### What is Control Tower?
- **Multi-Account Management**: Govern multiple AWS accounts
- **Features**:
  - ✅ Automated account setup
  - ✅ Guardrails, now called controls (preventive / detective / proactive)
  - ✅ Landing zone setup
  - ✅ Centralized logging
- **Built On**: Organizations, SCPs, Config

| Control type | What it does | Built with |
|---|---|---|
| **Preventive** | **Blocks** disallowed actions | SCPs, RCPs or declarative policies |
| **Detective** | **Flags** noncompliant resources | **AWS Config rules** |
| **Proactive** | Checks **before CloudFormation** creates resources | **CloudFormation hooks** |

- Controls apply to **OUs** and the accounts in them. Preventive controls **don't restrict the management account**.
- **Account Factory:** creates **new, standardized accounts**. Existing accounts in the organization can also be **enrolled** (prerequisites apply).

---

## 🔗 SHARING RESOURCES WITH AWS RAM

**AWS Resource Access Manager (RAM)** shares supported **resources** across accounts instead of duplicating them.

| Resource | Can share with |
|---|---|
| **VPC subnets** | Accounts in the **same organization** only |
| **Transit Gateway** | Other AWS accounts, including outside the organization |
| **Route 53 Resolver rules** | Other AWS accounts, including outside the organization |

- Shared VPC: the **owner** manages the VPC, subnets, route tables, NACLs and gateways. **Participants** manage **their own** resources, such as EC2 instances and security groups.
- You can't share **default subnets**.

---

## 🧭 MULTI-ACCOUNT EXAM CLUES

| Clue in the question | Choose |
|---|---|
| One bill and combined usage discounts | **Organizations consolidated billing** |
| Block actions across accounts or an OU | **SCP** |
| Limit outside access to your organization's resources | **RCP** |
| Set up a **governed multi-account environment** | **Control Tower** |
| Self-service standard new accounts | **Account Factory** |
| Many accounts use the **same subnets** | **RAM** (VPC sharing) |
| Require a tag **when a resource is created** | **SCP** with a tag condition (supported actions) |


## 🤝 THIRD-PARTY ACCESS
- Cross-account **role** + `sts:ExternalId` condition in the **trust policy**
- Prevents the **confused deputy** problem; the third party generates the ID

---

---

## ⚠️ CRITICAL EXAM POINTS

1. **Organizations**: Manage multiple accounts, consolidated billing
2. **SCPs**: Restrict account permissions, don't apply to management account
3. **OUs**: Organize accounts hierarchically
4. **Tag Policies**: Enforce consistent tagging
5. **Permission Boundaries**: Maximum permissions limit
6. **Identity Center**: SSO for AWS and applications
7. **Directory Services**: Managed AD, Simple AD, AD Connector
8. **Control Tower**: Multi-account governance
9. **Resource Policies**: Can grant access to external principals
10. **Roles**: Principal must assume role to get permissions

---

## 📋 QUICK REFERENCE

### Organizations Setup
1. Create organization (management account)
2. Create/invite member accounts
3. Organize into OUs
4. Apply SCPs to OUs/accounts
5. Enable tag policies

### SCP Examples
- **Deny S3**: `Deny s3:*`
- **Allow Only EC2**: replace the broad `FullAWSAccess` allow with `Allow ec2:*` along the account's path (other actions are then implicitly denied)

### Permission Boundary Example
- User policy: `Allow s3:*`
- Boundary: `Allow ec2:*`
- Result: No permissions (no intersection)

---

*Last Updated: Based on AWS SAA-C03 Exam Guide*
