# Service Cards: Networking and Content Delivery

What each service does. Say your answer out loud, then flip the card.

10 cards.

<div class="fc-reversible"></div>

### 1. Amazon VPC

<details>
<summary>Answer</summary>

**What it is:** Your own isolated virtual network in AWS, with address ranges, subnets and routes.

**Use it when:** AWS resources need controlled private networking.

**Exam clues:** subnets, route tables, gateways

**Don't confuse it with:** Security groups and network ACLs are controls inside it.

</details>

---

### 2. Elastic Load Balancing (ELB)

<details>
<summary>Answer</summary>

**What it is:** Spreads incoming traffic across healthy targets.

**Use it when:** You need one entry point for several servers, containers or other targets.

**Exam clues:** ALB, NLB, Gateway Load Balancer

**Don't confuse it with:** Auto Scaling changes how many servers there are.

</details>

---

### 3. Amazon Route 53

<details>
<summary>Answer</summary>

**What it is:** AWS's DNS service: registers domain names, answers name lookups and can check health.

**Use it when:** Users need a domain name directed to your service, possibly with routing rules.

**Exam clues:** DNS, routing policies, alias records

**Don't confuse it with:** A load balancer, which handles application requests. This service answers DNS lookups; the client then connects to the destination.

</details>

---

### 4. Amazon CloudFront

<details>
<summary>Answer</summary>

**What it is:** A content delivery network that serves and caches content from locations near users.

**Use it when:** You need faster web delivery and fewer requests to the origin.

**Exam clues:** CDN, caching, edge locations

**Don't confuse it with:** Global Accelerator: routes and proxies traffic to your application endpoints. For caching content, think of this service.

</details>

---

### 5. AWS Global Accelerator

<details>
<summary>Answer</summary>

**What it is:** Gives fixed entry IP addresses and routes users over AWS's network to healthy endpoints.

**Use it when:** A global TCP or UDP application needs better routing, fixed addresses or quick regional failover.

**Exam clues:** static anycast IPs, TCP and UDP

**Don't confuse it with:** CloudFront: delivers and caches content.

</details>

---

### 6. AWS Direct Connect

<details>
<summary>Answer</summary>

**What it is:** A dedicated network connection between your site and AWS that avoids the public internet.

**Use it when:** You want a path that bypasses the public internet, with fewer latency surprises, including for large steady transfers.

**Exam clues:** dedicated link, virtual interfaces

**Don't confuse it with:** It isn't encrypted by default; a VPN is.

</details>

---

### 7. AWS Site-to-Site VPN

<details>
<summary>Answer</summary>

**What it is:** Encrypted IPsec tunnels between your network and AWS.

**Use it when:** You need a secure site connection that can be set up quickly.

**Exam clues:** IPsec tunnels, customer gateway

**Don't confuse it with:** Client VPN: connects individual users.

</details>

---

### 8. AWS Client VPN

<details>
<summary>Answer</summary>

**What it is:** A managed VPN for individual users' devices to reach private networks.

**Use it when:** Remote workers need access from laptops.

**Exam clues:** remote users, OpenVPN

**Don't confuse it with:** Site-to-Site VPN: connects whole sites.

</details>

---

### 9. AWS PrivateLink

<details>
<summary>Answer</summary>

**What it is:** Gives private access to a specific service through an endpoint, without joining whole networks.

**Use it when:** Other VPCs need one service privately, even with overlapping addresses.

**Exam clues:** interface endpoint, endpoint service

**Don't confuse it with:** VPC peering: connects the networks themselves.

</details>

---

### 10. AWS Transit Gateway

<details>
<summary>Answer</summary>

**What it is:** A central network hub connecting many VPCs and on-premises networks.

**Use it when:** Point-to-point connections would become too many to manage.

**Exam clues:** hub and spoke, transitive routing

**Don't confuse it with:** VPC peering: one-to-one and not transitive.

</details>
