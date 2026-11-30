# AWS Lambda & Serverless - Handnote 📝

## ⚡ AWS LAMBDA

### What is Lambda?
- **Serverless compute** service
- **Run code** without provisioning servers
- **Pay per request** & compute time
- **Automatic scaling**

### Supported Runtimes
- **Node.js, Python, Ruby, Java, Go, .NET, Custom Runtime**
- **Container images** (up to 10 GB)

### Lambda Limits
- **Memory**: 128 MB - 10 GB (in 1 MB increments)
- **Timeout**: classic exam limit **15 minutes**; since **19 Nov 2026** on-demand functions allow **30 minutes**
- **Ephemeral storage**: 512 MB - 10 GB
- **Deployment package**: 50 MB (zipped), 250 MB (unzipped)
- **Container images**: Up to 10 GB

### Lambda Pricing
- **Requests**: First 1M requests/month FREE
- **Compute**: $0.0000166667 per GB-second
- **Free tier**: 1M requests, 400,000 GB-seconds/month

---

## 🔧 LAMBDA FEATURES

### Environment Variables
- **Key-value pairs** for configuration
- **Encrypted** with KMS (optional)
- ✅ **Use for**: API keys, database URLs, feature flags

### Layers
- **Shared code** & libraries
- **Reusable** across functions
- **Up to 5 layers** per function
- ✅ **Use for**: Common libraries, custom runtimes

### Versions & Aliases
- **Versions**: Immutable snapshots
- **Aliases**: Pointers to versions
- ✅ **Use for**: Blue/green deployments, canary releases

### Reserved Concurrency
- **Reserve** concurrent executions
- **Prevents** other functions from using capacity
- ✅ **No extra charge** to configure (but it leaves less concurrency for other functions)

### Provisioned Concurrency
- **Pre-warm** functions (no cold start)
- **Guaranteed** capacity
- 💰 **Additional cost**

---

## 🔗 LAMBDA INTEGRATIONS

### API Gateway
- **REST APIs** & **HTTP APIs**
- **Request/response** transformation
- ✅ **Use for**: Serverless APIs

### Application Load Balancer
- **Target type**: Lambda function
- **HTTP/HTTPS** requests
- ✅ **Use for**: Serverless web applications

### S3
- **Event notifications** trigger Lambda
- **Object created/deleted** events
- ✅ **Use case**: Image processing, file validation

### DynamoDB
- **Streams** trigger Lambda
- **Real-time processing**
- ✅ **Use case**: Data transformation, analytics

### SQS
- **Message queue** triggers Lambda
- **Batch processing**
- ✅ **Use case**: Async processing, decoupling

### SNS
- **Topic notifications** trigger Lambda
- **Pub/sub** messaging
- ✅ **Use case**: Event-driven architectures

### EventBridge
- **Event bus** triggers Lambda
- **Custom events**
- ✅ **Use case**: Event-driven workflows

### CloudWatch Events/EventBridge
- **Scheduled** execution (cron)
- **Event-based** triggers
- ✅ **Use case**: Scheduled tasks, automation


## 📨 THREE WAYS LAMBDA IS INVOKED

| | **Synchronous** | **Asynchronous** | **Event source mapping** |
|---|---|---|---|
| How | Caller **waits** for the result | Event is **queued**; the sender doesn't wait | Lambda **reads** records and sends **batches** |
| Examples | API Gateway, ALB, direct call | **S3, SNS, EventBridge** | **SQS, Kinesis, DynamoDB Streams**, MSK, Kafka, MQ, DocumentDB |
| Failures | The **caller** handles or retries them | **Function errors:** 2 more tries. **Throttles and system errors:** retried up to **6 hours** by default | Depends on the source (see below) |

**Asynchronous failures:** configure an **on-failure destination** or **DLQ**, or discarded events are lost.

| | **Destinations** | **Dead-letter queue** |
|---|---|---|
| Handles | **Success and failure** | Discarded events only |
| Sends | Event plus **invocation details** | The event |
| Targets | SQS, SNS, Lambda, EventBridge; S3 for failures | SQS or SNS (standard) |

**SQS as an event source**

- On success, Lambda **deletes** the messages. On failure, they become **visible again** after the visibility timeout.
- Put the DLQ on the **SQS source queue**, **not** on the Lambda function.
- By default, one failure can make the **whole batch** return. **Report batch item failures** so only the failed messages are retried.

**Streams:** a failed batch can block progress on its shard until it succeeds, expires or reaches your configured retry limit.

⚠️ Records can arrive **more than once**, so make functions **idempotent** (safe to run again).

---

## 🧭 LAMBDA EXAM CLUES

| Clue in the question | Choose |
|---|---|
| Work longer than the limit | **ECS/Fargate** or **AWS Batch** |
| Many short steps that run longer in total | **Step Functions** |
| **CPU-bound** function is slow | **Increase memory** (more CPU comes with it) |
| Cold starts hurt response time | **Provisioned concurrency** |
| Stop a function from **overwhelming** a database | **Reserved concurrency** (a cap) |
| Too many **database connections** | **RDS Proxy** |
| Dependencies too big for a zip package | **Container image** (up to 10 GB) |

### Limits and Concurrency
- Payload limits: **6 MB** synchronous request and response; **1 MB** asynchronous.
- **Reserved concurrency** both **guarantees and caps** a function's capacity, at no extra charge. At least **100** must stay unreserved. **Provisioned concurrency** costs extra.
- **Container images:** up to **10 GB**.

### VPC Internet Access
- A function attached to your VPC **loses its default internet access**. For internet, use **private subnets** with a route to a **NAT gateway**. Putting it in a **public subnet doesn't help**. For supported AWS services, a **VPC endpoint** avoids NAT.

---

---

## 🛡️ LAMBDA SECURITY

### IAM Roles
- ✅ **Execution role**: Permissions Lambda needs
- ✅ **Resource-based policies**: Who can invoke function
- ⚠️ **Never use IAM users** for Lambda

### VPC Access
- ✅ **Deploy in VPC** for private resource access
- ℹ️ **Cold starts** in a VPC are no longer much slower (shared Hyperplane ENIs since Sep 2019; older material says they are)
- ✅ **Use VPC endpoints** to avoid NAT Gateway

### Encryption
- ✅ **Encrypt environment variables** with KMS
- ✅ **Encrypt code** at rest (automatic)
- ✅ **Encrypt in transit** (HTTPS)

---

## 📊 LAMBDA MONITORING

### CloudWatch Logs
- ✅ **Automatic logging** to CloudWatch Logs
- ✅ **Log groups** created automatically
- ✅ **Retention**: 1 day - Never (configurable)

### CloudWatch Metrics
- **Invocations**: Number of times function invoked
- **Duration**: Execution time
- **Errors**: Number of errors
- **Throttles**: Number of throttled requests
- **Concurrent Executions**: Current concurrent executions

### X-Ray Integration
- ✅ **Distributed tracing**
- ✅ **Performance analysis**
- ✅ **Debugging** complex applications

---

## ⚡ LAMBDA BEST PRACTICES

### Performance
- ✅ **Choose right memory** (CPU scales with memory)
- ✅ **Use layers** for common dependencies
- ✅ **Optimize package size** (faster cold starts)
- ✅ **Use provisioned concurrency** for low latency needs
- ✅ **Avoid VPC** unless necessary (since Sep 2019 the VPC cold-start penalty is mostly gone, but you need NAT or VPC endpoints for internet/AWS access)

### Security
- ✅ **Least privilege** IAM roles
- ✅ **Encrypt** environment variables
- ✅ **Use VPC endpoints** instead of NAT Gateway
- ✅ **Scan code** for vulnerabilities

### Cost Optimization
- ✅ **Right-size memory** allocation
- ✅ **Optimize code** (faster execution = lower cost)
- ✅ **Use reserved concurrency** wisely
- ✅ **Monitor** unused functions

---

## 🚀 SERVERLESS ARCHITECTURE

### Benefits
- ✅ **No server management**
- ✅ **Automatic scaling**
- ✅ **Pay per use**
- ✅ **High availability**

### Common Patterns
- **API Backend**: API Gateway + Lambda
- **Event Processing**: S3 → Lambda → DynamoDB
- **Scheduled Tasks**: EventBridge → Lambda
- **Data Processing**: Kinesis → Lambda → S3


## 🚀 DYNAMODB ESSENTIALS

### Capacity Math
- **1 RCU** = 1 strong **or** 2 eventual reads/sec, up to **4 KB**
- **1 WCU** = 1 write/sec, up to **1 KB**
- **Transactions** cost **2×**
- **Round each item up** first (Query and Scan round the total)
- Example: 80 reads/sec of 6 KB = 160 RCU strong, 80 eventual

### Read Consistency
- **Eventual** = default, half price, may be slightly stale
- **Strong** = `ConsistentRead=true`; **table and LSI only** (not GSI or streams)

### GSI vs LSI
| | GSI | LSI |
|---|---|---|
| Keys | New partition key | Same partition key, new sort key |
| Create | **Any time** | **Table creation only** |
| Capacity | Own | Table's |
| Consistency | Eventual | Eventual or strong |
| Default quota | 20 | 5 |

### Must Know
- **Hot partition**: use a key with many evenly used values (limit 3,000 RCU / 1,000 WCU per partition)
- **Transactions**: all or nothing, up to 100 items / 4 MB
- **400 KB** item limit → large object in S3, key in DynamoDB
- **On-Demand** = unpredictable; **Provisioned** (+ auto scaling) = steady
- **DAX** = microsecond cached reads, DynamoDB only
- **Streams** = change feed kept 24 hours → Lambda
- **TTL** = free deletes, within a few days (not instant)
- **PITR** = restore to any second, 1–35 days, into a new table
- **Global Tables** = multi-Region, multi-active


## 🧭 DYNAMODB EXAM CLUES

| Clue in the question | Choose |
|---|---|
| **Joins**, complex SQL, or move from MySQL **without code changes** | **RDS or Aurora**, not DynamoDB |
| Flexible schema, key-value access, serverless at large scale | **DynamoDB** |
| Microsecond reads **for DynamoDB** | **DAX** |
| Cache for a relational database, or custom computed results | **ElastiCache** |
| Reads **and writes** in several Regions | **Global tables** (Aurora Global Database has **one primary writer Region**) |
| React to item changes | **DynamoDB Streams → Lambda** (24-hour retention) |
| **Full-text** or typo-tolerant search over DynamoDB data | Send data to **OpenSearch** (zero-ETL integration, or Streams → Lambda) |

- The **OpenSearch zero-ETL** integration uses OpenSearch Ingestion. For ongoing sync with an initial load, it needs **point-in-time recovery** and **Streams**.

### DAX Consistency
- DAX speeds up **eventually consistent** reads to **microseconds**.
- **Strongly consistent** and transactional reads **pass through** to DynamoDB and **aren't cached**.
- Writes made through DAX are **write-through**. Writes that **bypass DAX** can leave cached data stale.
- Not a good fit for apps that need strong consistency or are **write-heavy**.

### On-Demand Throttling
- On-demand **can still throttle**. It instantly handles up to **double the previous traffic peak**; going beyond that **within 30 minutes** can throttle.
- Table throughput quotas, any maximum you set, and **hot partitions** also apply.

---

---

## 🌐 API GATEWAY

### API Types
- **REST**: full features (API keys, usage plans, caching, WAF, request validation, private and edge endpoints)
- **HTTP**: simpler and cheaper; Regional only; none of the REST-only features above
- **WebSocket**: two-way, persistent (chat, live updates)

### Endpoint Types (REST)
- **Edge-optimized** = global clients; **Regional** = same-Region clients or your own CloudFront; **Private** = VPC only

### Sign-in Methods
- AWS identities → **IAM (SigV4)**
- App users → **Cognito user pool**
- Custom or third-party tokens → **Lambda authorizer**

### Limits
- **10,000 req/sec**, burst **5,000** (default per account per Region; lower in some) → **429**
- **Usage plans + API keys** = per-customer limits (REST only). ⚠️ Keys are **not** authentication
- **Cache TTL**: default **300 s**, max **3600 s**, 0 = off (REST only)
- **Timeouts**: see the table below (REST 29 s default, HTTP API 30 s max, REST streaming up to 15 min)


## 🌍 CORS
- **When:** a web page calls an API on a **different origin** (domain, subdomain, protocol or port). Clue: a **"Cross-Origin Request Blocked"** browser error.
- Browsers send a preflight **OPTIONS** request for many cross-origin calls.
- **REST API with Lambda or HTTP proxy integration:** enabling CORS isn't enough by itself. Your **backend must return** the `Access-Control-Allow-*` headers.
- **HTTP API:** once you configure CORS, **API Gateway answers preflight requests** and uses its own CORS settings instead of the backend's headers.
- CORS is **not authentication**.

---

## ⏱️ API TIMEOUTS & STREAMING

| API | Integration timeout |
|---|---|
| **Regional or private REST** | 29 s by default; **can be raised** (may reduce your throttle quota) |
| **Edge-optimized REST** | 29 s; **can't** be raised |
| **HTTP API** | Maximum **30 s**; can't be raised |

- **REST response streaming** can stream a response for up to **15 minutes**. It needs a Lambda or HTTP **proxy** integration set to stream, has idle timeouts, costs extra and **can't use endpoint caching**.
- Older exam questions may call 29 seconds a fixed limit. For a long job that doesn't need a live response, use **asynchronous processing** (for example, SQS or Step Functions).

---

## 🧭 API GATEWAY EXAM CLUES

| Clue in the question | Choose |
|---|---|
| Browser blocks a cross-domain call | **Configure CORS** |
| Per-customer limits and quotas | **REST API + usage plans + API keys** (keys aren't authentication) |
| App users sign in | **Cognito user pool** authorization |
| Custom token or custom rules | **Lambda authorizer** |
| Two-way, live connection | **WebSocket API** |
| Simple, lower-priced Lambda proxy without REST-only features | **HTTP API** |
| Serverless web application | **CloudFront + S3** for the site; **API Gateway + Lambda + DynamoDB** for the backend |

---

---

## 🔀 STEP FUNCTIONS

| | Standard | Express |
|---|---|---|
| Max duration | **1 year** | **5 minutes** |
| Execution | Exactly-once | Async at-least-once; sync at-most-once |
| Pricing | Per state transition | Executions, duration, memory |
| Use | Long, auditable, human approval | High-volume, short events |

- Built-in **retry, error handling, branching, parallel, wait**
- ✅ Use instead of Lambdas calling Lambdas


## 🧱 STEP FUNCTIONS STATES & ERRORS

| State | Does |
|---|---|
| **Task** | Performs work |
| **Choice** | Branches (if/else) |
| **Wait** | Pauses |
| **Parallel** | Runs branches at the same time |
| **Map** | Repeats steps for **each item** |
| **Pass / Succeed / Fail** | Passes data, or ends successfully or with failure |

- **Retry** and **Catch** work on **Task, Parallel and Map** states. Retry can use **exponential backoff** with `IntervalSeconds`, `BackoffRate` and `MaxAttempts`.
- **Catch** moves to a fallback step after matching errors are no longer retried.
- Clue: "retry with backoff **without custom retry code**" → **Step Functions**.

---

---

## 👤 COGNITO

| | User Pool | Identity Pool |
|---|---|---|
| Purpose | **Sign-up and sign-in** | **Temporary AWS credentials** |
| Returns | JWT tokens | IAM credentials (through STS) |
| Use | API Gateway or ALB sign-in | App calls S3 or DynamoDB directly |

- **Guest access** = identity pool unauthenticated identities
- **Own S3 folder per user** = IAM policy variable such as `${cognito-identity.amazonaws.com:sub}`
- **App customers** → Cognito; **employees** → IAM Identity Center

### Cognito Exam Clues

| Clue in the question | Choose |
|---|---|
| App **sign-up and sign-in**, user directory | **User pool** |
| App needs **temporary AWS credentials** to call S3 or DynamoDB | **Identity pool** |
| Unsigned-in **guests** need limited AWS access | **Identity pool** unauthenticated access |
| Each user can reach **only their own S3 folder** | **Identity pool** role + IAM **policy variable** |
| **REST API** validates app users' tokens | **Cognito user pool authorizer** (HTTP APIs use a **JWT authorizer**) |
| Add login **in front of a web app** on an ALB | **ALB authentication** with Cognito on an **HTTPS** listener |
| **Employees** sign in to AWS accounts and business apps | **IAM Identity Center** |

- An identity pool **doesn't require a user pool**. It can accept social, **OIDC**, **SAML** and custom (developer-authenticated) identities.
- ℹ️ The ready-made sign-in pages are now called **managed login**; **hosted UI** is the older version.
- ⚠️ **Cognito Sync** is closed to new customers. AWS points to **AppSync** and **DynamoDB** as alternatives.
- The per-user variable `${cognito-identity.amazonaws.com:sub}` is the **identity pool's identity ID**, not the user pool's `sub`.

---

---

## ⚠️ CRITICAL EXAM POINTS

1. **Lambda timeout**: answer **15 minutes** on older/exam questions (current on-demand maximum: **30 minutes** since 19 Nov 2026)
2. **Lambda memory**: 128 MB - 10 GB (CPU scales with memory)
3. **Cold starts**: First invocation slower (use provisioned concurrency)
4. **IAM roles**: Use for Lambda (not IAM users)
5. **VPC access**: Use VPC endpoints or NAT for outbound access (VPC cold starts are no longer much slower since Sep 2019)
6. **Layers**: Shared code/libraries (up to 5 per function)
7. **Reserved concurrency**: Prevents other functions from using capacity
8. **Environment variables**: Encrypted with KMS (optional)
9. **API Gateway**: REST/HTTP APIs with Lambda
10. **Event sources**: S3, DynamoDB, SQS, SNS, EventBridge, etc.

---

## 📋 QUICK REFERENCE

### Lambda Handler
```python
def lambda_handler(event, context):
    # event: Input data
    # context: Runtime information
    return {
        'statusCode': 200,
        'body': 'Hello from Lambda!'
    }
```

### Common Integrations
- **API Gateway** → REST/HTTP APIs
- **S3** → Object processing
- **DynamoDB** → Stream processing
- **SQS** → Message processing
- **EventBridge** → Scheduled/event-driven

---

*Last Updated: Based on AWS SAA-C03 Exam Guide*
