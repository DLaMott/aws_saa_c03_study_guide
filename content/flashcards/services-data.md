# Service Cards: Data, AI and Media

What each service does. Say your answer out loud, then flip the card.

20 cards.

<div class="fc-reversible"></div>

### 1. Amazon Athena

<details>
<summary>Answer</summary>

**What it is:** Runs SQL queries directly on data in S3 without managing servers.

**Use it when:** You need occasional analysis of files already in S3.

**Exam clues:** serverless SQL, pay for data scanned

**Don't confuse it with:** Redshift: data warehouse for heavy repeated analytics.

</details>

---

### 2. Amazon Redshift

<details>
<summary>Answer</summary>

**What it is:** A data warehouse for large analytical SQL queries.

**Use it when:** Business reporting combines and summarizes large amounts of data.

**Exam clues:** data warehouse, OLAP, Spectrum

**Don't confuse it with:** RDS: everyday application transactions.

</details>

---

### 3. AWS Glue

<details>
<summary>Answer</summary>

**What it is:** Serverless tools for preparing and moving data, with a catalog describing it.

**Use it when:** Data must be discovered, cleaned or transformed before analysis.

**Exam clues:** ETL, crawlers, Data Catalog

**Don't confuse it with:** Athena queries the data.

</details>

---

### 4. Amazon EMR

<details>
<summary>Answer</summary>

**What it is:** Runs big data frameworks such as Apache Spark and Hadoop.

**Use it when:** You need those frameworks and more control over processing.

**Exam clues:** Spark, Hadoop clusters

**Don't confuse it with:** Glue: more managed data preparation.

</details>

---

### 5. Amazon Kinesis

<details>
<summary>Answer</summary>

**What it is:** Services for collecting and processing real-time streaming data.

**Use it when:** Data arrives continuously and consumers need to process it quickly.

**Exam clues:** streams, shards, replay

**Don't confuse it with:** SQS: work queue rather than a replayable stream.

</details>

---

### 6. Amazon Managed Streaming for Apache Kafka (Amazon MSK)

<details>
<summary>Answer</summary>

**What it is:** Managed Apache Kafka.

**Use it when:** Existing apps use Kafka or need its tools.

**Exam clues:** Kafka, topics, brokers

**Don't confuse it with:** Kinesis: AWS's own streaming service.

</details>

---

### 7. Amazon OpenSearch Service

<details>
<summary>Answer</summary>

**What it is:** Managed search and analysis of text and log data.

**Use it when:** You need full-text search or log dashboards.

**Exam clues:** search, log analytics

**Don't confuse it with:** Athena: SQL over files in S3.

</details>

---

### 8. Amazon Quick

<details>
<summary>Answer</summary>

**What it is:** Business dashboards and visual analysis; the dashboard part was formerly called QuickSight.

**Use it when:** People need to explore and share business charts.

**Exam clues:** BI dashboards, SPICE

**Don't confuse it with:** Managed Grafana: mainly operational monitoring dashboards.

ℹ️ AWS pages also use **AWS Quick**, with **Quick Sight** for the dashboard part.

</details>

---

### 9. AWS Lake Formation

<details>
<summary>Answer</summary>

**What it is:** Helps build a data lake and control who can access its tables, rows and columns.

**Use it when:** A shared data lake needs central, detailed permissions.

**Exam clues:** data lake governance

**Don't confuse it with:** Glue prepares and catalogs data.

</details>

---

### 10. AWS Data Exchange

<details>
<summary>Answer</summary>

**What it is:** A marketplace-style service for finding and using data from other providers.

**Use it when:** You need third-party datasets.

**Exam clues:** subscribe to data

**Don't confuse it with:** Glue transforms your data.

</details>

---

### 11. AWS Data Pipeline

<details>
<summary>Answer</summary>

**What it is:** An older service for scheduling data movement and processing.

**Use it when:** Older questions describe scheduled data workflows between services.

**Exam clues:** legacy data workflows

**Don't confuse it with:** Glue and Step Functions are common current alternatives, depending on the work.

⚠️ **Closed to new customers** and in maintenance mode.

</details>

---

### 12. Amazon SageMaker AI

<details>
<summary>Answer</summary>

**What it is:** Tools for building, training and running your own machine learning models.

**Use it when:** A team needs custom models rather than a ready-made AI feature.

**Exam clues:** train and deploy models

**Don't confuse it with:** Rekognition and similar services provide ready-made abilities.

</details>

---

### 13. Amazon Rekognition

<details>
<summary>Answer</summary>

**What it is:** Analyzes images and video, such as detecting objects or faces.

**Use it when:** You need to understand visual content.

**Exam clues:** image analysis, moderation

**Don't confuse it with:** Textract: text and structure from documents.

</details>

---

### 14. Amazon Textract

<details>
<summary>Answer</summary>

**What it is:** Extracts printed text, handwriting, forms and tables from documents.

**Use it when:** Scanned documents must become usable data.

**Exam clues:** forms, tables, OCR and more

**Don't confuse it with:** Comprehend: finds meaning in text.

</details>

---

### 15. Amazon Comprehend

<details>
<summary>Answer</summary>

**What it is:** Finds meaning in text, such as sentiment, names and key phrases.

**Use it when:** You need to analyze reviews or other written text.

**Exam clues:** natural language processing, sentiment

**Don't confuse it with:** Textract gets text out of documents first.

</details>

---

### 16. Amazon Transcribe

<details>
<summary>Answer</summary>

**What it is:** Turns spoken words into written ones.

**Use it when:** Calls or recordings need a written record or subtitles.

**Exam clues:** speech to text

**Don't confuse it with:** Polly: the reverse direction.

</details>

---

### 17. Amazon Polly

<details>
<summary>Answer</summary>

**What it is:** Turns text into spoken audio.

**Use it when:** An app needs to read content aloud.

**Exam clues:** text to speech

**Don't confuse it with:** Transcribe: the reverse direction.

</details>

---

### 18. Amazon Translate

<details>
<summary>Answer</summary>

**What it is:** Converts text from one language to another.

**Use it when:** Content must be available in other languages automatically.

**Exam clues:** language translation

**Don't confuse it with:** Transcribe changes speech to text, not language.

</details>

---

### 19. Amazon Lex

<details>
<summary>Answer</summary>

**What it is:** Builds voice or text chatbots that understand what users want.

**Use it when:** You need a conversational interface.

**Exam clues:** chatbot, intents

**Don't confuse it with:** Polly only produces speech.

</details>

---

### 20. Amazon Kinesis Video Streams

<details>
<summary>Answer</summary>

**What it is:** Takes in live video from devices for storage, playback and processing.

**Use it when:** Cameras need to send video into AWS.

**Exam clues:** video ingestion

**Don't confuse it with:** Kinesis Data Streams: general data records.

</details>
