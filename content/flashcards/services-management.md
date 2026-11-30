# Service Cards: Management, Governance and Cost

What each service does. Say your answer out loud, then flip the card.

22 cards.

<div class="fc-reversible"></div>

### 1. Amazon CloudWatch

<details>
<summary>Answer</summary>

**What it is:** Collects metrics and logs, shows dashboards and raises alarms.

**Use it when:** You need to monitor how resources and apps are performing.

**Exam clues:** metrics, logs, alarms

**Don't confuse it with:** CloudTrail: who made API calls. Config: how settings changed.

</details>

---

### 2. AWS CloudTrail

<details>
<summary>Answer</summary>

**What it is:** Records account activity and API calls.

**Use it when:** You need to know who did what, when and from where.

**Exam clues:** audit trail, API history

**Don't confuse it with:** CloudWatch: performance monitoring.

</details>

---

### 3. AWS Config

<details>
<summary>Answer</summary>

**What it is:** Records resource configurations and checks them against rules.

**Use it when:** You need configuration history or to find noncompliant resources.

**Exam clues:** compliance rules, change history

**Don't confuse it with:** CloudTrail records the action; Config records the resulting settings.

</details>

---

### 4. AWS CloudFormation

<details>
<summary>Answer</summary>

**What it is:** Creates and manages resources from written templates.

**Use it when:** Infrastructure must be repeatable and managed as code.

**Exam clues:** stacks, change sets, drift

**Don't confuse it with:** Elastic Beanstalk focuses on deploying applications.

</details>

---

### 5. AWS Organizations

<details>
<summary>Answer</summary>

**What it is:** Manages multiple AWS accounts together, with one bill and organization-wide limits.

**Use it when:** A company needs to group and govern many accounts.

**Exam clues:** OUs, SCPs, consolidated billing

**Don't confuse it with:** Control Tower sets up a governed environment on top of it.

</details>

---

### 6. AWS Control Tower

<details>
<summary>Answer</summary>

**What it is:** Sets up and governs a multi-account AWS environment using best practices.

**Use it when:** You want a prepared landing zone, controls and standard new accounts.

**Exam clues:** landing zone, controls, Account Factory

**Don't confuse it with:** Organizations is the underlying account structure.

</details>

---

### 7. AWS Systems Manager

<details>
<summary>Answer</summary>

**What it is:** A set of tools for operating servers and other resources, including secure shell sessions and patching.

**Use it when:** You need to run commands, patch or connect to machines at scale.

**Exam clues:** Session Manager, Run Command, Parameter Store

**Don't confuse it with:** CloudFormation creates infrastructure; this helps operate it.

</details>

---

### 8. AWS Auto Scaling

<details>
<summary>Answer</summary>

**What it is:** Creates scaling plans for several kinds of resources from one place.

**Use it when:** Related servers, containers and database capacity should scale together.

**Exam clues:** scaling plans

**Don't confuse it with:** EC2 Auto Scaling: server groups only.

ℹ️ AWS now provides guidance for **moving from scaling plans** to the scaling policies of individual scaling services.

</details>

---

### 9. AWS Compute Optimizer

<details>
<summary>Answer</summary>

**What it is:** Uses usage data to recommend better resource sizes and find idle resources.

**Use it when:** You suspect resources are too large or too small.

**Exam clues:** rightsizing recommendations

**Don't confuse it with:** Cost Explorer analyzes spending.

</details>

---

### 10. AWS Health Dashboard

<details>
<summary>Answer</summary>

**What it is:** Shows AWS events and planned changes that may affect your account.

**Use it when:** You need to know whether AWS itself is affecting your resources.

**Exam clues:** AWS events, scheduled maintenance

**Don't confuse it with:** CloudWatch monitors your resources' behavior.

</details>

---

### 11. AWS Service Catalog

<details>
<summary>Answer</summary>

**What it is:** Lets administrators offer approved products that users can launch.

**Use it when:** Teams need self-service without broad permissions to create anything.

**Exam clues:** portfolios, launch constraints

**Don't confuse it with:** CloudFormation defines stacks; this controls which products people launch.

</details>

---

### 12. AWS Well-Architected Tool

<details>
<summary>Answer</summary>

**What it is:** Guides a question-based review of a workload against AWS best practices.

**Use it when:** You want to find design risks and plan improvements.

**Exam clues:** six pillars, high-risk issues

**Don't confuse it with:** Trusted Advisor runs checks on an account.

</details>

---

### 13. AWS License Manager

<details>
<summary>Answer</summary>

**What it is:** Tracks and controls software license use.

**Use it when:** You must manage vendor licenses across AWS and possibly on premises.

**Exam clues:** license limits, bring your own license

**Don't confuse it with:** Dedicated Hosts supply hardware visibility some licenses need.

</details>

---

### 14. Amazon Managed Grafana

<details>
<summary>Answer</summary>

**What it is:** Managed dashboards for viewing data from many monitoring sources.

**Use it when:** Teams want Grafana dashboards without running the servers.

**Exam clues:** visualization, Grafana

**Don't confuse it with:** Managed Service for Prometheus stores and queries metrics.

</details>

---

### 15. Amazon Managed Service for Prometheus

<details>
<summary>Answer</summary>

**What it is:** Managed collection storage and querying for Prometheus-style metrics.

**Use it when:** Container teams need metrics and PromQL queries without running the system.

**Exam clues:** PromQL, container metrics

**Don't confuse it with:** Managed Grafana shows dashboards.

</details>

---

### 16. AWS Management Console

<details>
<summary>Answer</summary>

**What it is:** The web interface for using AWS.

**Use it when:** A person wants to view and manage resources in a browser.

**Exam clues:** web sign-in

**Don't confuse it with:** AWS CLI: commands in a terminal.

</details>

---

### 17. AWS CLI

<details>
<summary>Answer</summary>

**What it is:** A command-line tool for using AWS services.

**Use it when:** You want to run or script AWS actions from a terminal.

**Exam clues:** commands, scripts

**Don't confuse it with:** AWS Management Console: the browser interface.

</details>

---

### 18. AWS Proton

<details>
<summary>Answer</summary>

**What it is:** Let platform teams offer standard deployment templates to developers.

**Use it when:** Older exam questions describe self-service templates for container or serverless apps.

**Exam clues:** templates, platform teams

**Don't confuse it with:** Service Catalog: approved products more generally.

⚠️ **Retired:** AWS's notice set end of support for **7 Oct 2026**, which has passed. Deployed infrastructure remains. It was still on the exam list when checked.

</details>

---

### 19. AWS Cost Explorer

<details>
<summary>Answer</summary>

**What it is:** Charts and filters past spending and usage, forecasts, and gives purchase recommendations.

**Use it when:** You want to understand what is driving your bill.

**Exam clues:** trends, forecast, Savings Plan advice

**Don't confuse it with:** AWS Budgets: alerts when limits are crossed.

</details>

---

### 20. AWS Budgets

<details>
<summary>Answer</summary>

**What it is:** Tracks cost or usage against limits you set, with alerts and optional actions.

**Use it when:** You need to be warned when actual or forecast spending crosses a limit.

**Exam clues:** threshold, alert, budget action

**Don't confuse it with:** Cost Explorer: analysis.

</details>

---

### 21. AWS Cost and Usage Report

<details>
<summary>Answer</summary>

**What it is:** The most detailed billing line items, delivered to S3.

**Use it when:** You need to query billing data in fine detail.

**Exam clues:** line items, Athena

**Don't confuse it with:** Cost Explorer: ready-made charts.

</details>

---

### 22. Savings Plans

<details>
<summary>Answer</summary>

**What it is:** Lower prices in return for committing to a set hourly spend for one or three years.

**Use it when:** You have steady usage and can make a commitment.

**Exam clues:** commitment discount

**Don't confuse it with:** Spot: discounted capacity that can be interrupted.

</details>
