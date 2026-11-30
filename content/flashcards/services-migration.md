# Service Cards: Migration and Transfer

What each service does. Say your answer out loud, then flip the card.

6 cards.

<div class="fc-reversible"></div>

### 1. AWS DMS

<details>
<summary>Answer</summary>

**What it is:** Moves data between databases, including ongoing changes while the source stays in use.

**Use it when:** You need to migrate a database with little downtime.

**Exam clues:** change data capture, replication

**Don't confuse it with:** Schema conversion tools help when database engines differ.

</details>

---

### 2. AWS DataSync

<details>
<summary>Answer</summary>

**What it is:** Automates fast online copying of files and objects between storage systems.

**Use it when:** Large file sets must be moved or copied on a schedule.

**Exam clues:** NFS, SMB, S3, EFS, FSx

**Don't confuse it with:** Storage Gateway provides ongoing hybrid storage access.

</details>

---

### 3. AWS Transfer Family

<details>
<summary>Answer</summary>

**What it is:** Managed file transfer endpoints, such as SFTP, backed by AWS storage.

**Use it when:** Partners must keep using standard file transfer tools.

**Exam clues:** SFTP, FTPS, FTP, AS2

**Don't confuse it with:** DataSync: storage-to-storage copying.

</details>

---

### 4. AWS Application Migration Service

<details>
<summary>Answer</summary>

**What it is:** Moves servers to AWS by continuously copying their disks, then launching them there.

**Use it when:** You want to lift and shift servers with little downtime.

**Exam clues:** rehost, MGN

**Don't confuse it with:** Elastic Disaster Recovery: similar copying for recovery.

</details>

---

### 5. AWS Application Discovery Service

<details>
<summary>Answer</summary>

**What it is:** Collects information about on-premises servers and their connections.

**Use it when:** Older questions describe planning a migration by discovering what exists.

**Exam clues:** inventory, dependencies

**Don't confuse it with:** Application Migration Service moves the servers.

⚠️ **Closed to new customers since 7 Nov 2025.** AWS points to AWS Transform.

</details>

---

### 6. AWS Snow Family

<details>
<summary>Answer</summary>

**What it is:** Physical devices for moving data and computing where networks are limited.

**Use it when:** Older questions describe transfers too large or slow for the network.

**Exam clues:** Snowball, offline transfer

**Don't confuse it with:** DataSync: online transfer.

⚠️ **Closed to new customers.** Snowball Edge support ends 31 Dec 2026 in commercial Regions; Snowcone and Snowmobile were retired earlier.

</details>
