# AWS VPC & Networking - Handnote 📝

## 🌐 CIDR (Classless Inter-Domain Routing)

### CIDR Notation
| CIDR | Subnet Mask | IPs | Description |
|------|-------------|-----|-------------|
| `/32` | 255.255.255.255 | 1 | Single IP |
| `/24` | 255.255.255.0 | 256 | Last octet can change |
| `/16` | 255.255.0.0 | 65,536 | Last two octets can change |
| `/8` | 255.0.0.0 | 16M+ | Last three octets can change |
| `/0` | 0.0.0.0 | All | All IPv4 addresses |

### Private IP Ranges
- `10.0.0.0/8` (10.0.0.0 - 10.255.255.255) - Large networks
- `172.16.0.0/12` (172.16.0.0 - 172.31.255.255) - Default VPCs
- `192.168.0.0/16` (192.168.0.0 - 192.168.255.255) - Home networks

---

## 🏗️ VPC COMPONENTS

### Default VPC
- ✅ Auto-created with every AWS account
- ✅ Internet connectivity enabled
- ✅ Public IPv4 address assigned
- ✅ Public & private DNS names
- ✅ One subnet per AZ

### Custom VPC
- **CIDR**: IP address range (e.g., `10.0.0.0/16`)
- **Subnets**: Subdivisions tied to specific AZ
- **Route Tables**: Control traffic routing
- **Internet Gateway (IGW)**: Provides internet access
- **NAT Gateway**: Internet access for private subnets

---

## 🔀 PUBLIC vs PRIVATE SUBNETS

### Making a Subnet Public
1. Attach **Internet Gateway (IGW)** to VPC
2. Add route in route table: `0.0.0.0/0 → igw-xxxxx`

### Private Subnet
- No route to IGW
- Use NAT Gateway for outbound internet access


## 📏 SUBNET MUST-KNOWS
- A **public subnet** has a **direct route to an internet gateway**. A subnet without that route is private.
- A subnet lives in **one AZ**. Its size can be **/16** (largest) to **/28** (smallest).
- AWS **reserves 5 addresses** in each subnet (the first four and the last). A /24 has **251** usable.

---

---

## 🚪 INTERNET GATEWAY (IGW)

### Features
- **One IGW per VPC** (can attach/detach)
- Provides **IPv4 & IPv6** internet access
- **Horizontally scaled, redundant, highly available**
- **No bandwidth constraints**
- Must be attached to VPC to work

### Requirements for Internet Access
1. ✅ Route table entry to IGW
2. ✅ Public IP or Elastic IP on instance
3. ✅ Security Group allows traffic
4. ✅ NACL allows traffic (stateless - check both inbound & outbound)

---

## 🛡️ BASTION HOSTS

### Purpose
- Public EC2 instance to SSH into private EC2 instances
- Acts as secure jump box

### Security Best Practice
- **Security Group**: Allow port 22 (SSH) from company's **public CIDR** only
- ⚠️ NOT from private CIDR (developers connect from internet)


## 🔐 ADMIN ACCESS
- **Bastion host:** an EC2 jump server in a public subnet that you must secure and maintain.
- **SSM Session Manager:** shell access with **no bastion, no inbound port 22 and no public IP**. The instance needs the SSM Agent, IAM permissions and a network path to Systems Manager. Session logging can be turned on.
- Clue: "most secure, least overhead administrative access" → **Session Manager**.

---

---

## 🔄 NAT INSTANCES vs NAT GATEWAYS

### NAT Instances (Legacy - Deprecated)
- ⚠️ EC2 instance in public subnet
- ⚠️ Disable source/destination check
- ⚠️ Not highly available (single instance)
- ⚠️ Manual scaling & management

### NAT Gateway (Recommended)
- ✅ AWS-managed service
- ✅ Redundant **within one AZ**. For high availability, use **one per AZ** and route each private subnet to the one in its AZ (zonal mode)
- ✅ **No security groups** on a NAT gateway
- ✅ Auto-scaling
- ✅ **$0.045/hour + $0.045/GB** processed
- ✅ Handles IPv4 traffic only
- ✅ **5 Gbps**, scaling automatically up to **100 Gbps**

### NAT Gateway Setup
1. Create NAT Gateway in **public subnet** (zonal mode, the default; a regional NAT Gateway, added Nov 2025, needs no public subnet)
2. Allocate Elastic IP
3. Update **private subnet route table**: `0.0.0.0/0 → nat-gateway-id`

### Egress-Only Internet Gateway (EIGW)
- Very similar to NAT Gateway but only for IPV6 (NAT Gateway for IPV4)

---

## 🔒 SECURITY GROUPS vs NACLs

| Feature | Security Groups | NACLs |
|---------|----------------|-------|
| **Level** | Instance level | Subnet level |
| **State** | **Stateful** (return traffic auto-allowed) | **Stateless** (check both directions) |
| **Rules** | Allow rules only | Allow & Deny rules |
| **Evaluation** | All rules evaluated | Rules evaluated in order (lowest # first) |
| **Default** | Deny all inbound, Allow all outbound | Allow all (default) |
| **Ephemeral Ports** | Not needed (stateful) | **Must allow** (1024-65535) |

### ⚠️ Key Exam Points
- **Security Groups are stateful**: If outbound allowed, inbound return traffic auto-allowed
- **NACLs are stateless**: Must explicitly allow both inbound & outbound
- **NACL ephemeral ports**: Must allow return traffic on ephemeral ports (1024-65535)

---

## 🤝 VPC PEERING

### Features
- Connect **two VPCs** together
- **Non-overlapping CIDR blocks** required
- **Non-transitive**: A↔B and B↔C does NOT mean A↔C
- Works: Same account, different accounts, different regions

### Setup
1. Create peering connection
2. **Update route tables** in both VPCs
3. Update Security Groups (can reference peered VPC SGs)

### ⚠️ Key Point
- **NOT transitive** - need separate peering for each pair

---

## 🎯 VPC ENDPOINTS

### Gateway Endpoints (FREE)
- **S3 & DynamoDB only**
- Add route to route table
- No internet gateway, NAT, or VPN needed
- **No additional cost**

### Interface Endpoints ($$$)
- **Most AWS services** (and partner or your own services). **S3 and DynamoDB support them too**
- Uses **PrivateLink** technology
- **$0.01/hour per endpoint + $0.01/GB** data processed
- ENI in your subnet
- Requires Security Group

### Use Cases
- Private access to AWS services
- Avoid NAT Gateway costs
- Keep traffic within AWS network


## 🔀 GATEWAY vs INTERFACE ENDPOINTS

| | **Gateway endpoint** | **Interface endpoint** |
|---|---|---|
| Services | **S3 and DynamoDB only** | Most AWS services, **including S3 and DynamoDB** |
| How it works | **Route table** entry | **Network interface** in your subnet (PrivateLink) |
| Cost | **No charge** | Hourly and per GB |
| From **on premises** (VPN or Direct Connect) | ❌ | ✅ |
| From a **peered VPC** | ❌ | ✅ |

- **Private EC2 to S3 or DynamoDB in the same Region, lowest cost** → **gateway endpoint**.
- **On-premises servers need private access to S3** → **interface endpoint**.

---

---

## 📊 VPC FLOW LOGS

### Features
- Capture metadata about network traffic
- Can be created at: **VPC, Subnet, or ENI level**
- Captures: Accepted & rejected traffic
- **No real-time** - logs are delivered with delay

### Destinations
- **S3**: Analyze with Athena
- **CloudWatch Logs**: Analyze with CloudWatch Logs Insights
- **Amazon Data Firehose**

⚠️ Flow logs are **metadata**. To copy actual packets, use **Traffic Mirroring**

### Use Cases
- Troubleshoot connectivity issues
- Security analysis
- Network monitoring

---

## 🌉 CONNECTING TO DATA CENTER

### Site-to-Site VPN
- **Virtual Private Gateway (VGW)** on AWS side
- **Customer Gateway (CGW)** on on-prem side
- **Public internet** connection (encrypted)
- **Max 1.25 Gbps per tunnel** (standard tunnel; since late 2025 a VPN on Transit Gateway / Cloud WAN can use 5 Gbps large bandwidth tunnels — not on a VGW)
- **VPN CloudHub**: Hub-and-spoke model with multiple VPNs to same VGW

### Direct Connect
- **Private connection** (bypasses internet) from your remote network into your VPC
- **Dedicated**: 1 Gbps, 10 Gbps, 100 Gbps, 400 Gbps (AWS provided; 400 Gbps is newer)
- **Hosted**: 50 Mbps - 25 Gbps (partner provided; older material says 10 Gbps)
- **More secure & stable** than VPN
- **Direct Connect Gateway**: Connect to multiple VPCs in different regions
- ⚠️ Warning: Setting up either a dedicated or hosted connection often takes longer than one month.

### Direct Connect Virtual Interfaces (VIFs)
- **Private VIF**: Access private AWS resources (EC2 in VPC)
- **Public VIF**: Access public AWS resources (S3, DynamoDB)


- **Transit VIF**: Reach **Transit Gateways** through a Direct Connect gateway

### Encryption
- ⚠️ **Direct Connect is NOT encrypted by default**
- **VPN over Direct Connect** = IPsec encryption
- **MACsec** = layer 2 link encryption; **10/100/400 Gbps dedicated** connections at selected locations (not hosted)

### Resiliency & Backup
- **Maximum resiliency**: separate connections on **separate devices** in **more than one location**
- **High resiliency**: **one** connection at **each of multiple** locations
- **Lower-cost backup**: **Site-to-Site VPN**
- VPN on a VGW is not recommended as backup for Direct Connect **above 1 Gbps**
- Each VPN connection has **two tunnels** for redundancy; configure both

### VPN or Direct Connect?
| Need | Choose |
|---|---|
| Set up **quickly**, lower cost, encrypted, over the internet | **Site-to-Site VPN** |
| **Consistent** performance or large steady transfers over a **private** link | **Direct Connect** |
| **Encrypt** traffic over Direct Connect | **VPN over Direct Connect** (or MACsec where supported) |
| **Lower-cost backup** for Direct Connect | **Site-to-Site VPN** |
| Connectivity **now**, while Direct Connect is being set up | **VPN now, Direct Connect later** |
| Individual users' laptops | **Client VPN** |

---

---

## 🚏 TRANSIT GATEWAY

### Purpose
- **Transitive peering** between VPCs, VPNs, Direct Connect
- Central hub for network topology
- Simplifies complex network architectures

### Use Cases
- Connect multiple VPCs
- Scale VPN beyond 1.25 Gbps (aggregate multiple tunnels)
- Hub-and-spoke architecture


### Connections and Routing

| Connect to the hub | How |
|---|---|
| **VPC** | VPC attachment |
| **Site-to-Site VPN** | VPN attachment |
| **Direct Connect** | **Transit VIF → Direct Connect gateway → TGW** |
| Another **Transit Gateway** | **Peering**, in the same or another Region; uses **static routes** |

**Traffic needs the right routes. Attaching a VPC alone isn't enough.**

- **VPC subnet route table:** add a route pointing to the TGW (and have a return path).
- **TGW route tables:** each attachment is **associated** with **one** table (which routes it uses). It can **propagate** (advertise) its routes into **one or more** tables.
- **Isolate prod and dev:** use separate TGW route tables, and don't give them routes to each other.
- A new setup may use a **default** route table for everything, so check it when you need isolation.
- Attach **one subnet in each AZ** that needs to use the TGW.
- ⚠️ **Overlapping VPC CIDRs can't be routed.** To expose one service despite overlap → **PrivateLink**.
- **More VPN throughput:** **ECMP** across VPN connections to a TGW requires **dynamic routing (BGP)**, not static routing.
- **Multicast:** enable it when **creating** the TGW. It isn't routed over VPN, Direct Connect or TGW peering attachments.
- **Firewall inspection:** enable **appliance mode** on the **appliance VPC's attachment** so a flow keeps using the same AZ.

---

---

## 🔗 PRIVATELINK (VPC Endpoint Services)

### Features
- Private connectivity to services in **other AWS accounts**
- **No VPC peering, internet, NAT, or route tables** needed
- Uses **Network Load Balancer (NLB)** + **ENIs**
- Expose services to many customer VPCs

### Use Cases
- SaaS providers exposing services
- Cross-account private connectivity


## 🧭 HOW TO CONNECT VPCs

| Need | Choose |
|---|---|
| Full network connection between **a few** VPCs | **VPC peering** |
| **Many** VPCs and on-premises networks, with **transitive** routing | **Transit Gateway** |
| Expose **one service** to other VPCs without joining the networks, even with **overlapping CIDRs** | **PrivateLink** |
| **Many accounts** deploy into **one centrally managed network** | **VPC sharing** (AWS RAM) |

- **Full mesh math:** n VPCs need **n × (n − 1) ÷ 2** peering connections. 10 VPCs need **45**.
- A peered VPC **can't use** the other VPC's internet gateway, NAT gateway, VPN, Direct Connect or gateway endpoint.
- **Transit Gateway** can be shared with AWS RAM, uses **route tables to separate** environments such as production and development, and supports **multicast**. **Appliance mode** keeps both directions of a flow going through the same inspection appliance's AZ.
- **PrivateLink:** the **consumer starts** the connection.

---

## 👥 VPC SHARING
- The **owner** shares **subnets** with accounts in the same **AWS Organization**, using **AWS RAM**.
- **Participants** create their own resources and security groups in shared subnets.
- Participants **can't manage** route tables, network ACLs or gateways. Default VPC subnets can't be shared.

---

---

## 🔍 VPC TRAFFIC MIRRORING

### Purpose
- Copy network traffic from ENIs for analysis
- Send to destinations for security/network analysis
- VPC Traffic Mirroring is a security feature that allows you to capture and inspect network traffic within your VPC in a non-intrusive way. The goal is to route traffic to security appliances that you manage for analysis.

---

## 🌍 IPv6 IN VPC

### Features
- Enable IPv6 for VPC
- **Egress-Only Internet Gateway**: Like NAT Gateway but for IPv6
- Provides outbound-only IPv6 internet access

---

## 🔥 AWS NETWORK FIREWALL

### Purpose
- Layer 3-7 protection for entire VPC
- Inspect traffic: VPC-to-VPC, outbound, inbound, Direct Connect, VPN

### Features
- Filter by IP, port, protocol, domain, regex
- Thousands of rules at VPC level
- Active flow inspection (intrusion prevention)
- Send matches to S3, CloudWatch Logs, Kinesis Firehose
- Managed by AWS Firewall Manager

---

## 💰 NETWORKING COSTS (Per GB)

### Intra-Region (Same Region)
- **Same AZ, private IPs**: **FREE** ✅
- **Different AZs, private IPs**: **$0.01/GB** (charged in each direction, so $0.02/GB in total)
- **Different AZs, public IPs**: **$0.01/GB** in each direction (older course material shows $0.02 as a simple model)

### Inter-Region
- **Cross-region**: **$0.02/GB**

### Key Cost Optimization Tips
- ✅ Use **private IPs** instead of public IPs
- ✅ Place instances in **same AZ** for cost savings (trade-off: HA)
- ✅ Use **VPC Endpoints** instead of NAT Gateway for S3/DynamoDB
- ✅ Keep traffic **within AWS** to minimize egress costs

### NAT Gateway vs VPC Endpoint (S3)
| Option | Cost |
|--------|------|
| **NAT Gateway** | $0.045/hour + $0.045/GB + data transfer |
| **VPC Endpoint** | FREE — no per-GB charge for EC2 ↔ S3 in the same region |

💡 **Tip**: VPC Endpoint much cheaper for S3/DynamoDB access


## 💻 AWS CLIENT VPN
- **Individual users** → AWS (OpenVPN-based, TLS)
- Sign in: Active Directory, SAML or certificates; add **authorization rules**
- Whole office or data center → **Site-to-Site VPN**

---

---

## ⚠️ CRITICAL EXAM POINTS

1. **Security Groups are stateful** - return traffic auto-allowed
2. **NACLs are stateless** - must allow both inbound & outbound
3. **NACL ephemeral ports** - must allow 1024-65535 for return traffic
4. **VPC Peering is NOT transitive** - need separate peering for each pair
5. **Internet access requires**: Route to IGW + Public IP + SG/NACL allow
6. **NAT Gateway**: $0.045/hour + $0.045/GB, highly available
7. **VPC Endpoints**: Gateway (S3/DynamoDB, FREE) vs Interface (others, $)
8. **Direct Connect**: Dedicated (1Gbps+) vs Hosted (50Mbps-25Gbps; older material says 10Gbps)
9. **Site-to-Site VPN**: Max 1.25 Gbps per tunnel (use Transit Gateway to scale)
10. **Route tables must be updated** for VPC peering, VPN, Direct Connect

---

## 📋 QUICK REFERENCE

### Making Subnet Public
1. Attach IGW to VPC
2. Route: `0.0.0.0/0 → igw-xxxxx`

### Private Subnet Internet Access
1. NAT Gateway in public subnet
2. Route: `0.0.0.0/0 → nat-gateway-id`

### VPC Peering Setup
1. Create peering connection
2. **Update route tables** in both VPCs
3. Update Security Groups

### VPC Endpoint for S3
1. Create Gateway Endpoint
2. Add route to route table
3. **FREE** - no NAT Gateway needed

---

*Last Updated: Based on AWS SAA-C03 Exam Guide*
