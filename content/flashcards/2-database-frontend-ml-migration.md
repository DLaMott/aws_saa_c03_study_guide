# SAA-C03 Services 2/4: Database, Front-End, ML, Migration

Pick the right service for each scenario.

28 cards. Click **Answer** to reveal each one.

### 1. MySQL/PostgreSQL-compatible OLTP database with storage that grows automatically (up to 256 TiB), 6 copies across 3 AZs, and up to 15 low-lag replicas.

- **A.** Amazon RDS for MySQL
- **B.** Amazon Aurora
- **C.** Amazon Redshift
- **D.** Amazon DynamoDB

<details>
<summary>Answer</summary>

**B. Amazon Aurora**

Choose Aurora for big, growing OLTP databases, fast failover, and Global Database (cross-Region replication in under a second). Aurora Replicas can also be failover targets.

Older exam questions may still say 128 TiB.

</details>

---

### 2. A relational database for an intermittent, unpredictable workload, where capacity should scale automatically and you don't size instances.

- **A.** Aurora Serverless
- **B.** RDS with storage auto scaling
- **C.** DynamoDB on-demand
- **D.** RDS Multi-AZ

<details>
<summary>Answer</summary>

**A. Aurora Serverless**

Aurora Serverless v2 scales in Aurora Capacity Units (ACUs) and suits dev/test, spiky or infrequently used apps. DynamoDB on-demand is the equivalent if the question is NoSQL.

</details>

---

### 3. A managed document database that's compatible with MongoDB.

- **A.** Amazon DynamoDB
- **B.** Amazon DocumentDB
- **C.** Amazon Keyspaces
- **D.** Amazon Neptune

<details>
<summary>Answer</summary>

**B. Amazon DocumentDB**

Mongo means DocumentDB. Cassandra means Keyspaces. Graph means Neptune.

</details>

---

### 4. Serverless key-value NoSQL with single-digit-millisecond latency at any scale, automatic item expiry, and change streams.

- **A.** Amazon DynamoDB
- **B.** Amazon ElastiCache
- **C.** Amazon Aurora
- **D.** Amazon DocumentDB

<details>
<summary>Answer</summary>

**A. Amazon DynamoDB**

DynamoDB: TTL expires items, Streams triggers Lambda on changes, global tables give multi-Region active-active, DAX adds microsecond caching, and point-in-time recovery handles backups.

</details>

---

### 5. Take read pressure off a relational database and store user sessions in memory with sub-millisecond latency.

- **A.** Amazon ElastiCache
- **B.** DynamoDB DAX
- **C.** RDS read replica
- **D.** Amazon CloudFront

<details>
<summary>Answer</summary>

**A. Amazon ElastiCache**

ElastiCache (Redis/Valkey or Memcached) is a cache in front of RDS or a session store. DAX only works with DynamoDB.

</details>

---

### 6. Move an Apache Cassandra workload to a serverless service that uses CQL.

- **A.** Amazon DocumentDB
- **B.** Amazon Keyspaces
- **C.** Amazon Neptune
- **D.** Amazon DynamoDB

<details>
<summary>Answer</summary>

**B. Amazon Keyspaces**

Keyspaces is Apache Cassandra-compatible and serverless.

</details>

---

### 7. Store highly connected data for a social network, a recommendation engine or fraud-ring detection.

- **A.** Amazon Neptune
- **B.** Amazon Redshift
- **C.** Amazon DynamoDB
- **D.** Amazon OpenSearch

<details>
<summary>Answer</summary>

**A. Amazon Neptune**

Neptune is a graph database (Gremlin, openCypher, SPARQL). If the question talks about relationships between entities, think graph.

</details>

---

### 8. A managed Oracle database where the DBA still needs access to the operating system and custom patches.

- **A.** Amazon RDS for Oracle
- **B.** Amazon RDS Custom for Oracle
- **C.** Amazon Aurora
- **D.** Oracle on EC2 only

<details>
<summary>Answer</summary>

**B. Amazon RDS Custom for Oracle**

Standard RDS gives you no OS access. RDS Custom (Oracle and SQL Server) allows it while AWS still automates things like backups.

⚠️ RDS Custom for Oracle support ends 31 Mar 2027. AWS recommends moving to Oracle on EC2.

</details>

---

### 9. Redshift needs disaster recovery in case a whole Region goes down.

- **A.** Automated snapshots
- **B.** Enable cross-Region snapshot copy
- **C.** Multi-AZ Redshift
- **D.** A manual snapshot job to S3

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**B. Enable cross-Region snapshot copy**

Redshift copies snapshots to another Region automatically. Restore from the copy if the primary Region fails.

</details>

---

### 10. Trace requests end to end across microservices (Lambda, API Gateway, ECS) to find which one is slow.

- **A.** Amazon CloudWatch Logs
- **B.** AWS X-Ray
- **C.** AWS CloudTrail
- **D.** VPC Flow Logs

<details>
<summary>Answer</summary>

**B. AWS X-Ray**

X-Ray does distributed tracing and builds service maps. CloudTrail records API calls made to AWS, not requests flowing through your app.

</details>

---

### 11. Quickly build and host a full-stack web or mobile front end with authentication and a backend API, with CI/CD from Git.

- **A.** AWS Elastic Beanstalk
- **B.** AWS Amplify
- **C.** Amazon S3 static website
- **D.** AWS Device Farm

<details>
<summary>Answer</summary>

**B. AWS Amplify**

Amplify does front-end hosting plus backend features (Cognito auth, AppSync/API, storage) for web and mobile developers.

</details>

---

### 12. Throttle and set quotas per API client, identified by API keys.

- **A.** AWS WAF rate rules
- **B.** API Gateway usage plans
- **C.** Lambda reserved concurrency
- **D.** CloudFront signed URLs

<details>
<summary>Answer</summary>

**B. API Gateway usage plans**

API Gateway: usage plans and API keys, stage-level throttling (429 errors), response caching, Cognito or Lambda authorizers. REST APIs come in edge-optimized, regional and private types.

</details>

---

### 13. Test a mobile app on many real iOS and Android devices in the cloud.

- **A.** AWS Amplify
- **B.** AWS Device Farm
- **C.** Amazon AppStream 2.0
- **D.** AWS CodeBuild

<details>
<summary>Answer</summary>

**B. AWS Device Farm**

Device Farm tests on real phones, tablets and browsers.

</details>

---

### 14. Pull sentiment, entities and key phrases from customer reviews (or PHI from medical notes).

- **A.** Amazon Comprehend (Comprehend Medical for PHI)
- **B.** Amazon Textract
- **C.** Amazon Lex
- **D.** Amazon Rekognition

> _This Textract + Comprehend pairing was missed on TD Test 4._

<details>
<summary>Answer</summary>

**A. Amazon Comprehend (Comprehend Medical for PHI)**

Comprehend is NLP on text. For PDFs, Textract extracts the text first and Comprehend analyzes it.

</details>

---

### 15. Build a conversational chatbot (voice or text) for a call center.

- **A.** Amazon Polly
- **B.** Amazon Lex
- **C.** Amazon Transcribe
- **D.** Amazon Comprehend

<details>
<summary>Answer</summary>

**B. Amazon Lex**

Lex is the chatbot engine behind Alexa, and it works with Amazon Connect.

</details>

---

### 16. Turn articles into lifelike speech audio.

- **A.** Amazon Transcribe
- **B.** Amazon Polly
- **C.** Amazon Translate
- **D.** Amazon Lex

<details>
<summary>Answer</summary>

**B. Amazon Polly**

Polly turns text into speech. Transcribe goes the other way.

</details>

---

### 17. Detect faces, objects and unsafe content in images and video.

- **A.** Amazon Textract
- **B.** Amazon Rekognition
- **C.** Amazon SageMaker AI
- **D.** Amazon Comprehend

<details>
<summary>Answer</summary>

**B. Amazon Rekognition**

Rekognition does computer vision, including content moderation and celebrity and face search. For live video, Kinesis Video Streams feeds it.

</details>

---

### 18. Data scientists need to build, train, tune and deploy their own custom ML models.

- **A.** Amazon Rekognition
- **B.** Amazon SageMaker AI
- **C.** Amazon Comprehend
- **D.** AWS Batch

<details>
<summary>Answer</summary>

**B. Amazon SageMaker AI**

SageMaker AI is the full ML platform for custom models. The other AI services are pre-trained APIs.

</details>

---

### 19. Pull printed text, handwriting, forms and tables out of scanned documents.

- **A.** Amazon Rekognition
- **B.** Amazon Textract
- **C.** Amazon Comprehend
- **D.** Amazon Transcribe

<details>
<summary>Answer</summary>

**B. Amazon Textract**

Textract does OCR plus key-value and table extraction from documents.

</details>

---

### 20. Convert recorded call-center audio into text transcripts.

- **A.** Amazon Polly
- **B.** Amazon Transcribe
- **C.** Amazon Lex
- **D.** Amazon Translate

<details>
<summary>Answer</summary>

**B. Amazon Transcribe**

Transcribe turns speech into text and can redact PII. Transcribe Call Analytics is built for call centers.

</details>

---

### 21. Localize product descriptions into 10 languages automatically.

- **A.** Amazon Comprehend
- **B.** Amazon Translate
- **C.** Amazon Polly
- **D.** Amazon Lex

<details>
<summary>Answer</summary>

**B. Amazon Translate**

Translate is neural machine translation.

</details>

---

### 22. Securely ingest live video from thousands of cameras for playback and ML analysis.

- **A.** Kinesis Data Streams
- **B.** Kinesis Video Streams
- **C.** Amazon IVS
- **D.** Data Firehose

<details>
<summary>Answer</summary>

**B. Kinesis Video Streams**

Kinesis Video Streams handles video, audio and time-encoded data and integrates with Rekognition Video.

</details>

---

### 23. Before migrating, collect an inventory of on-premises servers, their utilization and their dependencies.

- **A.** AWS Application Discovery Service
- **B.** AWS Application Migration Service
- **C.** AWS DMS
- **D.** AWS Migration Hub only

> _Missed on TD Test 4._

<details>
<summary>Answer</summary>

**A. AWS Application Discovery Service**

Discovery Service is for planning (agentless or agent-based). It doesn't migrate anything. MGN does the actual migration.

⚠️ Application Discovery Service has been closed to new customers since 7 Nov 2025.

</details>

---

### 24. Lift-and-shift hundreds of physical servers or VMs with continuous block-level replication and minimal cutover time.

- **A.** AWS Application Discovery Service
- **B.** AWS Application Migration Service (MGN)
- **C.** AWS DataSync
- **D.** VM Import/Export

<details>
<summary>Answer</summary>

**B. AWS Application Migration Service (MGN)**

MGN installs a replication agent, lets you launch test instances, and then cuts over. It's the primary rehost tool.

</details>

---

### 25. Transfer and sync NFS/SMB/HDFS file shares to S3, EFS or FSx online, on a schedule, with integrity checks.

- **A.** AWS DataSync
- **B.** AWS Storage Gateway
- **C.** AWS Snowball Edge
- **D.** AWS Transfer Family

<details>
<summary>Answer</summary>

**A. AWS DataSync**

DataSync is for migrating or syncing data. Storage Gateway is for ongoing hybrid access to cloud storage.

</details>

---

### 26. Migrate an Oracle database to Aurora PostgreSQL with minimal downtime.

- **A.** AWS DataSync
- **B.** AWS DMS with the Schema Conversion Tool
- **C.** AWS MGN
- **D.** Native backup and restore

<details>
<summary>Answer</summary>

**B. AWS DMS with the Schema Conversion Tool**

DMS migrates data and keeps it in sync with ongoing change data capture (CDC). Moving between engine types also needs SCT, or DMS Schema Conversion, to convert the schema.

</details>

---

### 27. Move 500 TB from a site with slow internet, or run compute at a disconnected edge location.

- **A.** AWS DataSync
- **B.** AWS Snow Family (Snowball Edge)
- **C.** AWS Direct Connect
- **D.** S3 Transfer Acceleration

<details>
<summary>Answer</summary>

**B. AWS Snow Family (Snowball Edge)**

If the network transfer would take weeks, use Snowball Edge devices shipped back to AWS. Snowball Edge can also run EC2 and Lambda at the edge.

⚠️ Snowball Edge has been closed to new customers since 7 Nov 2025. AWS notices say support for **Snowball Edge** ends **31 Dec 2026** in commercial Regions (AWS notes exceptions for some GovCloud and restricted-Region customers with active jobs). Existing customers should plan their move now.

</details>

---

### 28. Partners upload files over SFTP, and the files need to land in S3. No servers to manage.

- **A.** SFTP server on EC2
- **B.** AWS Transfer Family
- **C.** AWS DataSync
- **D.** Amazon AppFlow

<details>
<summary>Answer</summary>

**B. AWS Transfer Family**

Transfer Family is managed SFTP, FTPS, FTP and AS2 into S3 or EFS.

</details>

---
