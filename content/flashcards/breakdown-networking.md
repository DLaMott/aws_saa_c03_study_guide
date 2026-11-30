# Breakdowns: Networking

Comparisons and key points. Recall as much as you can, then flip the card.

12 cards.

### 1. VPC building blocks

<details>
<summary>Answer</summary>

- **Subnet:** a slice of VPC addresses in **one AZ**.
- **Route table:** where traffic goes.
- **Internet gateway:** VPC connection for internet routing.
- **NAT gateway:** private IPv4 resources start outbound connections.
- **Security group:** resource-level traffic rules.
- **Network ACL:** subnet-level traffic rules.

</details>

---

### 2. Public subnet vs. private subnet

<details>
<summary>Answer</summary>

- **Public subnet:** its route table has a direct route to an **internet gateway**.
- **Private subnet:** has no direct route to an internet gateway.
- For direct IPv4 internet access, an instance also needs a **public address** and rules allowing traffic.
- Private IPv4 outbound access commonly uses a **NAT gateway**.

</details>

---

### 3. Security groups vs. network ACLs

<details>
<summary>Answer</summary>

| | **Security group** | **Network ACL** |
|---|---|---|
| Applies to | Resources such as instances | Subnets |
| State | **Stateful** | **Stateless** |
| Rules | Allow only | Allow and deny |
| Evaluation | All applicable allows | Numbered order; first match |

</details>

---

### 4. Internet gateway vs. NAT gateway vs. egress-only internet gateway

<details>
<summary>Answer</summary>

| Component | Remember |
|---|---|
| **Internet gateway** | Enables internet routing for a VPC |
| **NAT gateway (public)** | Private IPv4 resources start outbound internet connections |
| **Egress-only internet gateway** | IPv6 resources start outbound connections; unsolicited inbound is blocked |

A zonal public NAT gateway sits in a public subnet; regional mode differs.

</details>

---

### 5. Gateway endpoint vs. interface endpoint

<details>
<summary>Answer</summary>

| | **Gateway endpoint** | **Interface endpoint** |
|---|---|---|
| How | Route table target | Private network interfaces |
| Services | **S3 and DynamoDB** | Many services through PrivateLink |
| Extra endpoint charge | No | Yes |

S3 also supports interface endpoints, useful for some on-premises access designs.

</details>

---

### 6. VPC peering vs. Transit Gateway vs. PrivateLink vs. VPC sharing

<details>
<summary>Answer</summary>

| Option | Use |
|---|---|
| **Peering** | Connect two VPCs; not transitive |
| **Transit Gateway** | Hub for many networks with controlled routing |
| **PrivateLink** | Expose a **specific service** privately |
| **VPC sharing** | Accounts launch resources into centrally owned subnets |

</details>

---

### 7. Site-to-Site VPN vs. Client VPN vs. Direct Connect

<details>
<summary>Answer</summary>

| Option | Connects | Clue |
|---|---|---|
| **Site-to-Site VPN** | A site to AWS | Encrypted, quicker setup |
| **Client VPN** | Individual users | Remote workers |
| **Direct Connect** | Your network to AWS over dedicated links | Bypasses the public internet |

Direct Connect isn't encrypted by default.

</details>

---

### 8. Direct Connect virtual interfaces: private, public and transit

<details>
<summary>Answer</summary>

| Virtual interface | Reaches |
|---|---|
| **Private** | VPC private addresses, through supported gateways |
| **Public** | AWS public services using public addresses |
| **Transit** | Transit Gateways through a Direct Connect gateway |

</details>

---

### 9. Route 53 routing policies

<details>
<summary>Answer</summary>

| Policy | Chooses based on |
|---|---|
| **Simple** | A basic record answer |
| **Weighted** | Assigned weights |
| **Latency** | Best expected AWS Region latency |
| **Failover** | Health of primary and secondary |
| **Geolocation** | User's location |
| **Geoproximity** | Geographic proximity, with optional bias |
| **Multivalue** | Multiple healthy answers |
| **IP-based** | Source network ranges |

</details>

---

### 10. DNS records: A, AAAA, CNAME and Route 53 alias

<details>
<summary>Answer</summary>

- **A:** name → IPv4 address.
- **AAAA:** name → IPv6 address.
- **CNAME:** name → another name; **not at the zone apex**.
- **Alias:** Route 53 feature pointing to supported AWS targets or records; **can be used at the apex**.

</details>

---

### 11. CloudFront vs. Global Accelerator

<details>
<summary>Answer</summary>

| | **CloudFront** | **Global Accelerator** |
|---|---|---|
| Main job | Content delivery and web requests | Routing and proxying traffic to application endpoints |
| Caching content | A core feature | Not its documented job |
| Common protocols | HTTP and HTTPS | TCP and UDP |
| Addresses | Normally a domain name; static-IP options exist | Fixed anycast entry IPs |

</details>

---

### 12. API Gateway: REST API vs. HTTP API vs. WebSocket API

<details>
<summary>Answer</summary>

- **REST API:** broader API management features, such as usage plans and API keys.
- **HTTP API:** simpler, often lower-cost option with fewer features.
- **WebSocket API:** two-way, persistent communication such as chat or live updates.

Choose by the required feature, not just the name “REST.”

</details>
