# AWS IAM - Handnote 📝

## 👥 IAM BASICS

### Key Concepts
- **Global service** (not region-specific)
- **Root account**: Created automatically; use only for tasks that need it, **not daily work**
- **Root-only task examples:** close the account, change root account settings, configure **S3 MFA Delete**, or repair an S3/SQS policy that locks everyone out (Organizations can provide centralized options for member accounts)
- ⚠️ Root isn't immune to every restriction: **SCPs** can limit member-account root users, and **RCPs** or **resource policy denies** can block access
- **IAM Users**: People in your organization
- **IAM Groups**: Collections of users
- **IAM Roles**: For AWS services & cross-account access
- **IAM Policies**: JSON documents defining permissions

### Users & Groups
- ✅ **Groups contain users** (not other groups)
- ✅ **Users can belong to multiple groups**
- ✅ **Permissions inherited** from groups
- ✅ **Best practice**: Use groups, not individual user policies

### Policy Inheritance
- **Group policies** → Inherited by all group members
- **User policies** → Attached directly to user
- **Combined permissions**: User gets permissions from all groups + direct policies

---

## 📜 IAM POLICIES

### Policy Structure
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "StatementID",
    "Effect": "Allow" | "Deny",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::bucket/*",
    "Condition": {
      "DateGreaterThan": {"aws:CurrentTime": "2023-01-01T00:00:00Z"}
    }
  }]
}
```

### Policy Elements
- **Version**: Policy language version (usually `2012-10-17`)
- **Effect**: `Allow` or `Deny`
- **Principal**: Who the statement applies to. Used in **resource-based** and **trust** policies, not identity-based ones (so it isn't in the example above)
- **Action**: API calls allowed/denied
- **Resource**: What resources the actions apply to
- **Condition**: Optional conditions for when policy applies

### Policy Types
- **Managed Policies**: AWS-managed or customer-managed (reusable)
- **Inline Policies**: Attached directly to user/group/role (not reusable)

### Policy Evaluation
1. Start with **deny** (implicit deny). Something must allow the request. (The account's **root user** starts with full access.)
2. An **explicit deny** in any applicable policy **always wins**.
3. **Same account:** an allow in an **identity-based OR resource-based** policy is generally enough.
4. **Cross-account:** need **both** an identity-based allow in the caller's account **and** a resource-side allow.
5. **Limits** such as SCPs, RCPs, permission boundaries and session policies can still block access. They don't grant access.

- ⚠️ **Exceptions:** a **role trust policy** and a **KMS key policy** must allow the access in their own right; an identity policy alone isn't enough.
- Some advanced cases, depending on **which principal ARN** a resource policy names, aren't limited by a boundary's or session policy's missing allow. An explicit deny still wins.

### Policy Types That Grant or Limit

| Policy type | What it does |
|---|---|
| **Identity-based** | Permissions attached to a user, group or role |
| **Resource-based** | On a resource; names the **Principal** (example: S3 bucket policy) |
| **Permission boundary** | **Maximum** for an IAM user or role from identity policies |
| **SCP** | Organization **limit on principals** in member accounts |
| **RCP** | Organization **limit on access to supported resources** in member accounts |
| **Session policy** | Passed for a temporary session to **narrow** its permissions |
| **ACL** | Older access list, such as for S3. Prefer policies; **not** the same as a network ACL |

---

## 🔐 IAM ROLES

### Purpose
- **Temporary credentials** for AWS services
- **Cross-account access**
- **Federation** (SAML, OIDC)

### When to Use Roles
- ✅ **EC2 instances** (not IAM users)
- ✅ **Lambda functions**
- ✅ **Cross-account access**
- ✅ **Federation** (Active Directory, etc.)

### Role Types
- **Service Roles**: For AWS services (EC2, Lambda, etc.)
- **Service-Linked Roles**: Pre-defined for specific services
- **Cross-Account Roles**: For accessing resources in other accounts

### Trust Policy
- Defines **who can assume** the role
- **Principal**: Service, account, or user that can assume role


### Assuming Roles
- A role has a **trust policy** (**who may assume it**) and **permissions policies** (**what it can do**).
- Role has permissions but can't be assumed → check the **trust policy** and the caller's permission to assume it, plus any denies or limits.
- **`sts:AssumeRole`** returns temporary credentials: access key, secret key and **session token**.
- AssumeRole duration: **15 minutes to 12 hours**, default **1 hour**; it can't exceed the role's maximum setting. **Role chaining** is limited to **1 hour**.
- An **instance profile** passes **one role** to an EC2 instance.
- Groups **can't be nested** and **can't be a `Principal`** in a policy.

---

---

## 🛡️ IAM SECURITY

### Password Policies
- **Minimum length**: 6-128 characters (default policy: 8)
- **Character requirements**: Uppercase, lowercase, numbers, symbols
- **Password expiration**: 1-1095 days
- **Password reuse**: Prevent reuse of last N passwords

### Multi-Factor Authentication (MFA)
- ✅ **Virtual MFA**: Mobile app (Google Authenticator, etc.)
- ✅ **Hardware MFA**: Physical device
- ✅ **U2F Security Key**: FIDO-compliant (now called FIDO security key / passkey)
- ✅ **Best practice**: Enable MFA for root account & privileged users (root MFA is enforced by AWS for all account types since Jun 2025)

### Access Keys
- **Access Key ID**: Public identifier
- **Secret Access Key**: Private key (shown only once)
- ⚠️ **Never commit** access keys to code
- ✅ **Rotate regularly**

---

## 🔍 IAM SECURITY TOOLS

### Credentials Report
- **CSV report** of all account users & credentials
- Shows: Password age, access keys, MFA status, last login
- ✅ **Download** for audit purposes

### Access Advisor
- Shows **service permissions granted** to user/role
- Shows **last accessed** date for each service
- ✅ **Identify unused permissions**

### IAM Access Analyzer
- **Identifies resources** shared with external entities
- **Zone of Trust**: Your account or organization
- ✅ **Find unintended access**

---

## 📋 IAM BEST PRACTICES

### General
- ✅ **Never use root account** for daily operations
- ✅ **One IAM user** per physical person
- ✅ **One IAM role** per application
- ✅ **Use groups** to assign permissions
- ✅ **Least privilege principle**
- ✅ **Enable MFA** for privileged users
- ✅ **Use strong password policy**
- ✅ **Rotate access keys** regularly
- ✅ **Remove unused credentials**

### For EC2
- ✅ **Use IAM roles** (not IAM users)
- ✅ **Roles automatically rotate** credentials
- ✅ **No access keys** needed

### For Applications
- ✅ **Use IAM roles** for Lambda, ECS, etc.
- ✅ **Never hardcode** credentials
- ✅ **Use temporary credentials**

---

## 🌐 IAM FEDERATION

### Purpose
- **Single Sign-On (SSO)** for enterprise
- **Temporary credentials** for external users

### Options
- **AWS SSO (Identity Center)**: Managed SSO service
- **SAML 2.0**: Enterprise identity providers
- **OpenID Connect (OIDC)**: Web identity providers
- **Custom Identity Broker**: Build your own

### Benefits
- ✅ **No IAM users** needed
- ✅ **Centralized identity management**
- ✅ **Temporary credentials** (more secure)

---

## 🔗 CROSS-ACCOUNT ACCESS

### Methods
1. **IAM Roles**: Assume role in another account
2. **Resource-Based Policies**: S3 bucket policies, KMS key policies
3. **AWS Organizations**: Centralized management

### IAM Role for Cross-Account
1. **Trust Policy**: Allow other account to assume role
2. **Permission Policy**: Define what role can do
3. **Assume Role**: Other account assumes role for temporary access


## 🤝 SHARED RESPONSIBILITY
- **AWS** = security **of** the cloud (facilities, hardware, service infrastructure)
- **You** = security **in** the cloud (**data and permissions** always)
- **EC2**: you patch the guest OS · **RDS**: AWS patches host OS and engine · **Lambda**: you secure code and dependencies

---


## 🧭 IAM EXAM CLUES

| Clue in the question | Choose or check |
|---|---|
| Code on EC2 needs AWS access | **IAM role** through an instance profile, not stored keys |
| Temporary access to another account | **Role** + trust policy + `sts:AssumeRole` |
| Developers create roles but must not exceed a limit | Require a **permission boundary** (and restrict changing it) |
| Allow exists but access is denied | **Explicit deny**, SCP/RCP, boundary or session policy; also the other account's allow |
| Sensitive action requires MFA | Policy condition **`aws:MultiFactorAuthPresent`** (applies to temporary credentials; test missing-key behavior) |
| Find external sharing or unused access | **IAM Access Analyzer** |
| Many workforce users need many accounts | **IAM Identity Center** |
| App customers need sign-in | **Amazon Cognito** |

---

---

## ⚠️ CRITICAL EXAM POINTS

1. **IAM is global** - not region-specific
2. **Root account** - protect with MFA; don't use for daily work
3. **Groups contain users** - not other groups
4. **EC2 instances** - use IAM roles, NOT IAM users
5. **Policy evaluation**: Explicit Deny > Allow > Implicit Deny
6. **MFA** - Enable for root & privileged users
7. **Access keys** - Rotate regularly, never commit to code
8. **Least privilege** - Grant minimum permissions needed
9. **Roles** - Temporary credentials, auto-rotate
10. **Federation** - SSO without creating IAM users

---

## 📋 QUICK REFERENCE

### Creating IAM User
1. IAM Console → Users → Add user
2. Set password policy
3. Add to groups (recommended)
4. Or attach policies directly

### Creating IAM Role
1. IAM Console → Roles → Create role
2. Select trusted entity (service, account, etc.)
3. Attach permission policies
4. Review & create

### Enabling MFA
1. IAM Console → Users → Select user
2. Security credentials tab
3. Assign MFA device
4. Scan QR code or enter serial number

---

*Last Updated: Based on AWS SAA-C03 Exam Guide*
