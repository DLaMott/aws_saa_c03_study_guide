# SAA-C03 Flashcards: Secure Architectures

Scenario practice for this exam area. Some cards have **two** correct answers.

35 cards. Pick your answer, then check it.

### 1. An IAM user's own policies don't mention a bucket. A bucket policy **in the same account** names that user's ARN and allows `s3:GetObject`. Nothing denies or limits the request. What happens?

- **A.** The download is allowed
- **B.** It's denied unless the user assumes a role
- **C.** It's denied, because the user policy must also allow it
- **D.** It's allowed only if an SCP grants the action

<details>
<summary>Answer</summary>

**A. The download is allowed**

⚠️ **Trap:** Within one account, an allow in the identity policy **or** the resource policy is generally enough. KMS key policies and role trust policies are exceptions to the usual rule. SCPs never grant anything.

</details>

---

### 2. A user in Account A needs to read objects directly from a bucket in Account B. Which TWO permissions are needed? (Choose TWO.)

- **A.** A permissions boundary in Account A with no identity policy
- **B.** An identity policy in Account A that allows the user to read the objects
- **C.** An SCP in Account B that grants the read
- **D.** A security group rule on the bucket
- **E.** A bucket policy in Account B that allows the Account A principal

<details>
<summary>Answer</summary>

**B and E**

⚠️ **Trap:** Cross-account access needs **both sides** to allow it. SCPs and boundaries only limit; they grant nothing.

</details>

---

### 3. A role has the correct S3 permissions, and the developer's policy allows `sts:AssumeRole`, but assuming it fails. Nothing else denies the request. What should you check first?

- **A.** The bucket's lifecycle rule
- **B.** The role's trust policy
- **C.** The role's S3 permissions policy
- **D.** The developer's console password policy

<details>
<summary>Answer</summary>

**B. The role's trust policy**

The **trust policy** says who may assume the role. The permissions policy says what the role can do afterwards.

</details>

---

### 4. An application uses one assumed role to assume a second role. What's the longest session it can request for the second role through the AWS CLI or API?

- **A.** 12 hours
- **B.** 36 hours
- **C.** 1 hour
- **D.** Whatever the second role's maximum session setting is

<details>
<summary>Answer</summary>

**C. 1 hour**

⚠️ **Trap:** This is **role chaining**, which is limited to 1 hour even if the role allows longer sessions.

</details>

---

### 5. A company must stop identities **outside its organization** from reaching supported resources in member accounts, even if a resource owner writes a policy that allows them. Which organization policy is designed for this?

- **A.** A service control policy (SCP)
- **B.** A tag policy
- **C.** A backup policy
- **D.** A resource control policy (RCP)

<details>
<summary>Answer</summary>

**D. A resource control policy (RCP)**

⚠️ **Trap:** **SCPs limit your own principals.** They don't restrict principals from outside the organization. RCPs limit access to your resources, and grant nothing.

</details>

---

### 6. Which TWO can an SCP **not** restrict? (Choose TWO.)

- **A.** Administrator users in a member account
- **B.** The root user of a member account
- **C.** Service-linked roles
- **D.** Users and roles in the management account
- **E.** A member account that is a delegated administrator

<details>
<summary>Answer</summary>

**C and D**

SCPs apply to member accounts, including their root users and delegated administrator accounts.

</details>

---

### 7. Across member accounts, people must be **unable to create** certain supported resources without a `CostCenter` tag. Which should you use?

- **A.** A tag policy with only the allowed values
- **B.** AWS Cost Anomaly Detection
- **C.** A cost allocation tag activated in Billing
- **D.** An SCP that denies the create request when the tag is missing

<details>
<summary>Answer</summary>

**D. An SCP that denies the create request when the tag is missing**

⚠️ **Trap:** A tag policy's **basic compliance rules don't require a tag** when a resource is created. Activating a cost allocation tag only affects billing reports.

</details>

---

### 8. You **invite** an existing account into your organization. You expected to use `OrganizationAccountAccessRole` to administer it, but the role isn't there. Why?

- **A.** SCPs delete the role when an account joins
- **B.** AWS doesn't create that role automatically in invited accounts
- **C.** The role exists only in the management account
- **D.** The role is created only after consolidated billing is turned off

<details>
<summary>Answer</summary>

**B. AWS doesn't create that role automatically in invited accounts**

Organizations creates the role automatically in accounts it **creates**. For invited accounts, create it yourself if needed.

</details>

---

### 9. A Control Tower control must check resources **before CloudFormation creates them**. Which type is it?

- **A.** Reactive
- **B.** Detective
- **C.** Proactive
- **D.** Preventive control built with an SCP

<details>
<summary>Answer</summary>

**C. Proactive**

**Proactive** controls use CloudFormation hooks. **Detective** controls use Config rules to flag problems.

</details>

---

### 10. A company wants to use AWS RAM to share a **VPC subnet** with a partner whose account is outside the company's AWS Organization. What's true?

- **A.** It can't share the subnet with that account
- **B.** It can share the subnet if the CIDR ranges don't overlap
- **C.** It can share the subnet if the partner accepts an invitation
- **D.** It can share only a default subnet

<details>
<summary>Answer</summary>

**A. It can't share the subnet with that account**

⚠️ **Trap:** Subnet sharing stays **within the same organization**. Don't assume every RAM resource follows that rule: a Transit Gateway can be shared outside it. Default subnets can't be shared.

</details>

---

### 11. A participant account uses a subnet shared with it through RAM. What can the participant do?

- **A.** Attach an internet gateway to the VPC
- **B.** Change the subnet's route table
- **C.** Launch its own EC2 instances and create its own security groups
- **D.** Replace the subnet's network ACL

<details>
<summary>Answer</summary>

**C. Launch its own EC2 instances and create its own security groups**

The **owner** manages the VPC, route tables, network ACLs and gateways. Participants manage their own resources.

</details>

---

### 12. An ECS task on Fargate **can't pull its private image from ECR**. Which IAM role should you check?

- **A.** The task role
- **B.** The task execution role
- **C.** The developer's role used to view the console
- **D.** The Auto Scaling service-linked role

<details>
<summary>Answer</summary>

**B. The task execution role**

⚠️ **Trap:** The **execution role** lets ECS set up the task (pull the image, send logs, fetch injected secrets). The **task role** is for your running code.

</details>

---

### 13. A container starts successfully on ECS, but the **application code** gets `AccessDenied` when writing to DynamoDB. Where should the permission normally be added?

- **A.** The task role
- **B.** The ECR repository policy
- **C.** The container image's Dockerfile
- **D.** The task execution role

<details>
<summary>Answer</summary>

**A. The task role**

⚠️ **Trap:** Running application code uses the **task role**. The execution role isn't for the app's AWS calls.

</details>

---

### 14. Each ECS task needs its **own network interface and security group**. Which network mode should you use?

- **A.** `none`
- **B.** `bridge`
- **C.** `host`
- **D.** `awsvpc`

<details>
<summary>Answer</summary>

**D. `awsvpc`**

With `awsvpc`, every task gets its own network interface.

</details>

---

### 15. A company is setting up Amazon FSx for Windows File Server with Active Directory. Which option **can't** it use for this?

- **A.** AWS Managed Microsoft AD
- **B.** AWS Managed Microsoft AD with a trust to another domain
- **C.** Its self-managed Microsoft AD with the required network connectivity
- **D.** AD Connector

<details>
<summary>Answer</summary>

**D. AD Connector**

⚠️ **Trap:** AD Connector works as a proxy for some AWS services, but **not FSx for Windows**.

</details>

---

### 16. A company needs a full Microsoft AD in AWS that has a **trust relationship** with its on-premises domain. Which service fits?

- **A.** Simple AD
- **B.** An Amazon Cognito user pool
- **C.** AWS Managed Microsoft AD
- **D.** AD Connector

<details>
<summary>Answer</summary>

**C. AWS Managed Microsoft AD**

**AWS Managed Microsoft AD** is real Microsoft AD and supports trusts. AD Connector is a proxy. Simple AD doesn't support trusts.

</details>

---

### 17. After the grace period, **nobody, including root or AWS**, may remove the lock on an AWS Backup vault. Which setting is required?

- **A.** Vault Lock in compliance mode
- **B.** A backup plan with a long schedule
- **C.** An IAM policy that denies deletion
- **D.** Vault Lock in governance mode

<details>
<summary>Answer</summary>

**A. Vault Lock in compliance mode**

⚠️ **Trap:** In **governance mode**, users with enough IAM permissions can remove the lock. An IAM policy can also be changed.

</details>

---

### 18. A company wants a publicly trusted certificate **issued by ACM** installed on its own web server outside AWS's integrated services. What should it request?

- **A.** A normal free ACM public certificate, then download its private key
- **B.** A paid ACM exportable public certificate
- **C.** A KMS asymmetric key
- **D.** An IAM server access key

<details>
<summary>Answer</summary>

**B. A paid ACM exportable public certificate**

⚠️ **Trap:** Older material says ACM public certificates can never be exported. To export one, request a paid **exportable** certificate. Certificates created before 17 June 2025 can't be exported.

</details>

---

### 19. You want an ACM certificate for a **custom domain on CloudFront**. In which Region must the certificate be?

- **A.** The Region of the S3 or ALB origin
- **B.** Every Region that has an edge location
- **C.** The Region closest to most viewers
- **D.** us-east-1

<details>
<summary>Answer</summary>

**D. us-east-1**

This rule applies to the certificate CloudFront shows to **viewers**. Certificates for the origin follow separate rules.

</details>

---

### 20. Users should be able to terminate EC2 instances only when their temporary credentials show they used MFA. Which policy condition key is central?

- **A.** `aws:SourceIp`
- **B.** `aws:RequestedRegion`
- **C.** `aws:MultiFactorAuthPresent`
- **D.** `aws:PrincipalOrgID`

<details>
<summary>Answer</summary>

**C. `aws:MultiFactorAuthPresent`**

The other keys check the network address, requested Region or organization. Test how your policy handles requests where the MFA key is missing.

</details>

---

### 21. A bucket policy must name everyone in an IAM group as the `Principal`. What's true?

- **A.** Nest the group inside another group first
- **B.** An IAM group can't be a Principal in a policy
- **C.** Add the group to an instance profile
- **D.** Use the group's ARN as the Principal

<details>
<summary>Answer</summary>

**B. An IAM group can't be a Principal in a policy**

Attach an identity policy to the group, or name supported principals such as users or roles. Groups also can't be nested.

</details>

---

### 22. How many IAM roles can one EC2 **instance profile** contain?

- **A.** One
- **B.** Ten
- **C.** Any number, if their policies don't conflict
- **D.** Two

<details>
<summary>Answer</summary>

**A. One**

One role can be used in several instance profiles, but each profile holds only one role.

</details>

---

### 23. Security wants to find resources, such as IAM roles or S3 buckets, that are **shared with an external account**. Which tool fits?

- **A.** AWS Artifact
- **B.** AWS Cost Explorer
- **C.** IAM Access Analyzer
- **D.** AWS X-Ray

<details>
<summary>Answer</summary>

**C. IAM Access Analyzer**

IAM Access Analyzer finds external access and can also report unused access.

</details>

---

### 24. A user's identity policy allows S3 and EC2. Their permissions boundary allows only S3. There are no other policies involved. What can the user do?

- **A.** Use any service
- **B.** Use only EC2
- **C.** Use both S3 and EC2
- **D.** Use only the allowed S3 actions

<details>
<summary>Answer</summary>

**D. Use only the allowed S3 actions**

⚠️ **Trap:** For identity-policy permissions, the result is the **overlap** of the identity policy and the boundary.

</details>

---

### 25. A session policy allows an action that the assumed role's identity policy doesn't allow. No resource policy is involved. Can the session perform it?

- **A.** No
- **B.** Yes, session policies add permissions
- **C.** Only if the session uses MFA
- **D.** Yes, but only for one hour

<details>
<summary>Answer</summary>

**A. No**

A session policy can **narrow** the role's identity-based permissions. It can't add to them.

</details>

---

### 26. A website sits **behind CloudFront**. You must block a short list of viewer IP addresses. What's the best choice?

- **A.** A network ACL on the origin subnet using viewer addresses
- **B.** An AWS WAF IP set rule on the CloudFront distribution
- **C.** AWS Shield Standard by itself
- **D.** A deny rule in the origin's security group

<details>
<summary>Answer</summary>

**B. An AWS WAF IP set rule on the CloudFront distribution**

⚠️ **Trap:** Requests reach the origin from CloudFront's origin-facing servers, so don't rely on an origin network rule matching the viewer's address as the source. Security groups also have no deny rules.

</details>

---

### 27. An IAM administrator's policy allows `kms:Decrypt`, but the KMS key policy neither allows the administrator nor enables IAM policies for the account. What happens?

- **A.** The IAM allow is enough for every KMS key
- **B.** The decrypt request is denied
- **C.** It succeeds if the data is in the same Region
- **D.** It succeeds because the user is an administrator

<details>
<summary>Answer</summary>

**B. The decrypt request is denied**

⚠️ **Trap:** A **KMS key policy** is an exception to the usual same-account rule. It must allow access directly or enable IAM policies to do so.

</details>

---

### 28. An auditor asks whether **your** resources have stayed compliant with a required configuration over time. Which service fits best?

- **A.** AWS Config
- **B.** AWS Shield
- **C.** AWS Trusted Advisor's service-limit checks
- **D.** AWS Artifact

<details>
<summary>Answer</summary>

**A. AWS Config**

⚠️ **Trap:** **Artifact** gives reports about AWS's own compliance. **Config** evaluates and records your resource configurations.

</details>

---

### 29. A SecureString parameter must be shared with another AWS account. Which TWO are needed? (Choose TWO.)

- **A.** A customer managed KMS key, with the other account allowed to use it
- **B.** An advanced-tier parameter shared through AWS RAM
- **C.** A standard-tier parameter
- **D.** The AWS managed key for Parameter Store
- **E.** Public read access to the parameter

<details>
<summary>Answer</summary>

**A and B**

Sharing needs the advanced tier. The AWS managed key can't be used for this cross-account SecureString.

</details>

---

### 30. An application's database secret managed by Secrets Manager must also be available in a second Region for disaster recovery. What should you use?

- **A.** An S3 lifecycle rule
- **B.** Copy the secret into the application code
- **C.** An IAM group in the second Region
- **D.** Secrets Manager multi-Region secret replication

<details>
<summary>Answer</summary>

**D. Secrets Manager multi-Region secret replication**

Secrets Manager can keep replicas of a secret in other Regions.

</details>

---

### 31. A bucket policy should allow access **only through one specific VPC endpoint**. Which condition key fits?

- **A.** `aws:MultiFactorAuthPresent`
- **B.** `aws:RequestedRegion`
- **C.** `aws:SourceVpce`
- **D.** `s3:x-amz-storage-class`

<details>
<summary>Answer</summary>

**C. `aws:SourceVpce`**

`aws:SourceVpce` compares the VPC endpoint ID. Plan deny rules carefully so you don't lock out needed administrators.

</details>

---

### 32. A company wants Control Tower to **report** noncompliant resources using AWS Config rules, without blocking their creation. Which control type is this?

- **A.** Proactive
- **B.** Session
- **C.** Detective
- **D.** Preventive

<details>
<summary>Answer</summary>

**C. Detective**

**Detect** finds problems. **Preventive** controls block disallowed actions.

</details>

---

### 33. A mobile app needs a user directory for sign-up and sign-in. It **doesn't** need AWS credentials. Which should it use?

- **A.** A Cognito identity pool alone
- **B.** A Cognito user pool
- **C.** IAM users for each app customer
- **D.** IAM Identity Center permission sets

<details>
<summary>Answer</summary>

**B. A Cognito user pool**

A **user pool** handles app sign-in. An **identity pool** exchanges an identity for temporary AWS credentials.

</details>

---

### 34. Which TWO are good ways to give an application on EC2 access to AWS while protecting its credentials? (Choose TWO.)

- **A.** Require IMDSv2 for instance metadata
- **B.** Build access keys into the AMI
- **C.** Share one administrator access key across instances
- **D.** Put long-term access keys in user data
- **E.** Attach a least-privilege IAM role through an instance profile

<details>
<summary>Answer</summary>

**A and E**

The role supplies temporary credentials. IMDSv2 adds protection when those credentials are requested from instance metadata.

</details>

---

### 35. Which action is generally a task for the account's **root user** rather than an ordinary IAM administrator?

- **A.** Creating an S3 bucket
- **B.** Creating an ordinary IAM role
- **C.** Launching an EC2 instance
- **D.** Turning on S3 MFA Delete

<details>
<summary>Answer</summary>

**D. Turning on S3 MFA Delete**

Protect root with MFA and use it only for tasks that require it.

</details>
