# Service Cards: Databases

What each service does. Say your answer out loud, then flip the card.

8 cards.

<div class="fc-reversible"></div>

### 1. Amazon RDS

<details>
<summary>Answer</summary>

**What it is:** Managed relational databases using familiar engines such as MySQL, PostgreSQL, Oracle and SQL Server.

**Use it when:** You need SQL and tables without managing the database server yourself.

**Exam clues:** relational, joins, managed SQL

**Don't confuse it with:** DynamoDB: key-value and document database.

</details>

---

### 2. Amazon Aurora

<details>
<summary>Answer</summary>

**What it is:** AWS's relational database compatible with MySQL and PostgreSQL, with storage copied across three zones.

**Use it when:** You want managed relational data with high availability and read scaling.

**Exam clues:** cluster, replicas, Global Database

**Don't confuse it with:** RDS: also offers other engines.

</details>

---

### 3. Amazon Aurora Serverless

<details>
<summary>Answer</summary>

**What it is:** A form of AWS's MySQL and PostgreSQL-compatible database that adjusts capacity automatically.

**Use it when:** Relational demand is intermittent or hard to predict.

**Exam clues:** automatic capacity, variable load

**Don't confuse it with:** DynamoDB on-demand: non-relational.

</details>

---

### 4. Amazon DynamoDB

<details>
<summary>Answer</summary>

**What it is:** A serverless key-value and document database with single-digit-millisecond performance.

**Use it when:** Access patterns are known and need to scale with little management.

**Exam clues:** NoSQL, partition key, global tables

**Don't confuse it with:** RDS: relational queries and joins.

</details>

---

### 5. Amazon ElastiCache

<details>
<summary>Answer</summary>

**What it is:** Managed in-memory caching using Valkey, Redis OSS or Memcached.

**Use it when:** Repeated reads or session data need very fast access.

**Exam clues:** cache, session store, reduce database load

**Don't confuse it with:** DAX: a cache made specifically for DynamoDB.

</details>

---

### 6. Amazon DocumentDB

<details>
<summary>Answer</summary>

**What it is:** A managed document database compatible with MongoDB.

**Use it when:** You're moving or building a MongoDB-compatible workload.

**Exam clues:** MongoDB, JSON documents

**Don't confuse it with:** DynamoDB: AWS's own key-value and document design.

</details>

---

### 7. Amazon Neptune

<details>
<summary>Answer</summary>

**What it is:** A managed graph database.

**Use it when:** The important questions are about relationships, such as friend networks or fraud links.

**Exam clues:** graph, relationships, Gremlin

**Don't confuse it with:** RDS: tables and rows.

</details>

---

### 8. Amazon Keyspaces

<details>
<summary>Answer</summary>

**What it is:** A serverless database compatible with Apache Cassandra.

**Use it when:** You're moving Cassandra workloads and want to keep its query language.

**Exam clues:** Cassandra, CQL

**Don't confuse it with:** DocumentDB: MongoDB compatibility.

</details>
