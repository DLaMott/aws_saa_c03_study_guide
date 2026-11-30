# Service Cards: App Integration, Front End and Developer Tools

What each service does. Say your answer out loud, then flip the card.

10 cards.

<div class="fc-reversible"></div>

### 1. Amazon SQS

<details>
<summary>Answer</summary>

**What it is:** A managed message queue: producers add messages and consumers collect them when ready.

**Use it when:** Parts of an app must be separated so a slow or unavailable consumer doesn't stop producers.

**Exam clues:** decouple, buffer, dead-letter queue

**Don't confuse it with:** SNS: pushes each message to subscribers.

</details>

---

### 2. Amazon SNS

<details>
<summary>Answer</summary>

**What it is:** A publish-and-subscribe messaging service that pushes a message to many subscribers.

**Use it when:** One event must reach several receivers.

**Exam clues:** topics, fan-out, notifications

**Don't confuse it with:** SQS: holds messages in a queue for consumers.

</details>

---

### 3. Amazon EventBridge

<details>
<summary>Answer</summary>

**What it is:** Routes events to targets using rules, and can run things on a schedule.

**Use it when:** AWS services, your apps or software providers send events that need routing.

**Exam clues:** event bus, rules, schedules

**Don't confuse it with:** SNS: simple publish-and-subscribe at high scale.

</details>

---

### 4. Amazon MQ

<details>
<summary>Answer</summary>

**What it is:** Managed message brokers using Apache ActiveMQ or RabbitMQ.

**Use it when:** An existing app uses a standard broker and you want to avoid rewriting it.

**Exam clues:** ActiveMQ, RabbitMQ, AMQP

**Don't confuse it with:** SQS: AWS's own queue, good for new designs.

</details>

---

### 5. AWS Step Functions

<details>
<summary>Answer</summary>

**What it is:** Coordinates steps of a workflow, including choices, retries and waits.

**Use it when:** A process has several stages whose order and errors need tracking.

**Exam clues:** state machine, orchestration

**Don't confuse it with:** EventBridge routes events; it doesn't manage the whole workflow's state.

</details>

---

### 6. Amazon AppFlow

<details>
<summary>Answer</summary>

**What it is:** Moves data between business software services and AWS with little or no code.

**Use it when:** Data from a tool such as Salesforce must reach S3 or Redshift.

**Exam clues:** SaaS data flows

**Don't confuse it with:** DataSync: file and object transfers between storage systems.

</details>

---

### 7. Amazon API Gateway

<details>
<summary>Answer</summary>

**What it is:** A managed front door for creating and controlling APIs.

**Use it when:** Clients need an API with controls such as sign-in checks and request limits.

**Exam clues:** REST, HTTP, WebSocket APIs, throttling

**Don't confuse it with:** A load balancer spreads traffic with fewer API management features.

</details>

---

### 8. AWS Amplify

<details>
<summary>Answer</summary>

**What it is:** Tools and hosting for building and deploying web and mobile apps.

**Use it when:** Front-end developers want to connect and deploy an app's backend quickly.

**Exam clues:** full-stack, hosting from Git

**Don't confuse it with:** Elastic Beanstalk: deploys web application environments.

</details>

---

### 9. AWS Device Farm

<details>
<summary>Answer</summary>

**What it is:** Tests apps on real, physical phones and tablets hosted by AWS.

**Use it when:** You need to test across many devices.

**Exam clues:** real devices, app testing

**Don't confuse it with:** It tests apps; Amplify helps build and host them.

</details>

---

### 10. AWS X-Ray

<details>
<summary>Answer</summary>

**What it is:** Traces a request as it moves through parts of an application.

**Use it when:** You need to find which step is slow or failing.

**Exam clues:** distributed tracing, service map

**Don't confuse it with:** CloudWatch: metrics, logs and alarms.

⚠️ Its **SDKs and daemon** (tools for sending trace data) entered maintenance mode on **25 Feb 2026**. AWS recommends moving to **OpenTelemetry**.

</details>
