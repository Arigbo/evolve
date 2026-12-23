# Cloud Service Models (IaaS, PaaS, SaaS)
**Cloud computing** means renting computers, storage and software over the internet and paying for what you use. The three service models differ in how much you manage yourself.

* **IaaS** (infrastructure as a service): you rent virtual machines, disks and networks. You look after the operating system and everything above it. Examples: Amazon EC2, Google Compute Engine.
* **PaaS** (platform as a service): you supply the code; the provider runs it. Examples: Google App Engine, Heroku, Vercel.
* **SaaS** (software as a service): you just use the finished program. Examples: Gmail, Slack, QuickBooks Online.

Think of food. IaaS is renting a kitchen, PaaS is handing your recipe to a cook, and SaaS is eating at a restaurant.

There is also **serverless**, or functions as a service: your code runs only when called, and you pay per use. AWS Lambda is the best-known example.

More control brings more work. Start as high up as you can, and move down only when you need something the higher level cannot do.

Whatever you choose, some duties stay with you: your data, and who has access to it.

? You rent a virtual machine and install the software yourself. Which model is this?
+ IaaS
- PaaS
- SaaS
! You manage the operating system and everything above it.
? Which is an example of SaaS?
+ Gmail
- A virtual machine
- A network cable
! You use the finished software.
? What always remains your responsibility?
+ Your data and who can access it
- The provider's building
- The physical disks
! No service model takes that over.

# Deployment Models (Public, Private, Hybrid)
Where the computers are, and who shares them, gives four models.

* **Public cloud**: a provider such as AWS serves many customers on shared equipment, kept apart by software. No upfront cost, and it grows quickly.
* **Private cloud**: equipment for one organisation, in its own building or hosted. More control, but you pay for it even when idle.
* **Hybrid**: both, connected. A bank might keep its core records at home and run its website in a public cloud.
* **Multi-cloud**: services from more than one public provider.

Reasons to keep something private include laws on where data may be stored, very old systems, or a steady heavy load that is cheaper to own.

Hybrid and multi-cloud sound safe but add work: two sets of tools, skills, networks and bills. Choose them for a clear reason, not only to avoid depending on one company.

**Region** matters too. A server in Johannesburg answers a user in Lagos differently from one in Virginia. Check speed, price, available services and local data rules, such as Nigeria's NDPA, before you choose.

? A bank keeps records on its own servers and its website in AWS. What is this?
+ Hybrid cloud
- Public cloud
- SaaS
! It joins private and public.
? What is a drawback of multi-cloud?
+ More tools, skills and bills to manage
- It works in one country only
- It has no security
! The extra effort needs a good reason.
? What should you consider when choosing a region?
+ Speed for users, price and data rules
- The region's flag
- The colour of the building
! Distance adds delay, and laws may restrict where data goes.

# Major Cloud Providers Overview
Three providers lead worldwide:

* **Amazon Web Services (AWS)**: the oldest and largest, with the widest choice of services and many jobs.
* **Microsoft Azure**: strong in companies that already use Windows, Microsoft 365 and Active Directory.
* **Google Cloud (GCP)**: known for data, machine learning and Kubernetes, which began at Google.

Others include Oracle Cloud, IBM Cloud, Alibaba Cloud, and simpler ones such as **DigitalOcean** and **Hetzner**. **Cloudflare** and **Vercel** focus on the web.

The ideas are the same under different names:

* Virtual machine: EC2, Virtual Machines, Compute Engine
* File storage: S3, Blob Storage, Cloud Storage
* Functions: Lambda, Azure Functions, Cloud Run functions
* Managed Kubernetes: EKS, AKS, GKE

Learn **one** well. The second takes a fraction of the time. If you are unsure, look at job adverts where you want to work.

All offer free tiers for beginners. Read the limits, set a spending alert on the first day, turn on two-step sign-in, and delete what you are not using.

? Which provider is known for its close fit with Windows and Microsoft 365?
+ Azure
- DigitalOcean
- Google Cloud
! Many companies extend their existing Microsoft setup.
? What is the AWS name for file (object) storage?
+ S3
- EC2
- Lambda
! EC2 is virtual machines; Lambda is functions.
? What should you do on the first day of a new cloud account?
+ Set a spending alert and turn on two-step sign-in
- Start the largest machine
- Share the password with the team
! These two steps prevent the most painful surprises.

# Cloud Adoption Benefits
Why do organisations move to the cloud?

* **No large purchase**: pay monthly instead of buying servers.
* **Speed**: a new server in minutes, not weeks.
* **Scaling**: add capacity for exam results day and remove it afterwards.
* **Reach**: serve users from a region near them.
* **Reliability**: several data centres, so one failure does not stop you.
* **Managed services**: the provider handles backups, updates and hardware.

It is not automatically cheaper. A machine left on day and night, unused, costs the same as a busy one. A steady, predictable load may be cheaper on hardware you own.

Common ways to move are known as the "Rs": **rehost** (move as it is), **replatform** (small changes, such as a managed database), **refactor** (redesign for the cloud), **retire** (switch it off) and **retain** (leave it where it is).

Begin with something small and low-risk. Learn, then move the important systems. Count the real costs: training, data transfer, running both systems for a while, and the possible difficulty of leaving later, called **lock-in**.

? Which benefit helps most on exam results day?
+ Adding capacity for a short time
- Buying larger servers
- Having fewer users
! You remove the extra capacity when the rush is over.
? Is the cloud always cheaper?
+ No, unused or steady heavy use can cost more
- Yes, always
- Yes, for large companies only
! It depends on how you use it.
? What does "rehost" mean?
+ Moving a system as it is
- Redesigning it completely
- Switching it off
! It is quick but brings few cloud advantages.

# Cloud Terminology
Words you will meet every day:

* **Region**: a place, such as Cape Town, with several data centres.
* **Availability zone**: one or more separate data centres in a region. Use two or more so a single failure does not stop you.
* **Instance**: one running virtual machine.
* **Scaling up** (vertical): a larger machine. **Scaling out** (horizontal): more machines.
* **Elasticity**: growing and shrinking automatically with demand.
* **Latency**: how long an answer takes. **Throughput**: how much is handled per second.
* **High availability**: designed to keep working when parts fail.
* **Durability**: the chance that stored data is not lost.
* **SLA**: the provider's written promise. 99.9 percent allows about 43 minutes of downtime a month; 99.99 percent about 4.
* **RPO and RTO**: how much data you can afford to lose, and how quickly you must be back.
* **Egress**: data leaving the cloud, which usually costs money.
* **Managed service**: the provider does the daily upkeep.

When you hear a new term, ask what problem it solves. The answer sticks better than a definition.

? About how much downtime does 99.9 percent allow per month?
+ 43 minutes
- 4 minutes
- 10 hours
! 0.1 percent of 30 days is about 43 minutes.
? Adding more machines side by side is called what?
+ Scaling out
- Scaling up
- Egress
! Scaling up means using a larger machine.
? Why use two availability zones?
+ If one fails, the other keeps working
- To pay two bills
- It is needed for email
! They are separate data centres.

# Linux Command Line Basics
Most servers run **Linux**, and you control them by typing.

```bash
pwd                      # where am I?
ls -la                   # list everything, with details
cd /var/log              # go to a folder
mkdir -p app/logs        # make folders
cp a.txt b.txt           # copy
mv b.txt old.txt         # move or rename
rm old.txt               # delete, with no bin to restore from
less syslog              # read a long file; q to quit
tail -f app.log          # follow new lines as they arrive
grep -i "error" app.log  # find lines
```

The strength is in joining commands. The pipe `|` sends one command's output to the next:

```bash
grep "404" access.log | awk '{print $7}' | sort | uniq -c | sort -rn | head
```

This lists the ten missing pages requested most often.

`>` writes output to a file, replacing it. `>>` adds to the end.

Press **Tab** to complete names, the up arrow for earlier commands, `Ctrl + R` to search them and `Ctrl + C` to stop. `man ls` opens the manual.

Read twice before you press Enter on `rm -r`, above all with `sudo`.

? What does the pipe | do?
+ Sends one command's output to another
- Deletes a file
- Opens a new window
! It lets small tools work together.
? What is the difference between > and >>?
+ > replaces the file; >> adds to it
- They are the same
- >> deletes the file
! Using > by mistake can wipe a file.
? How do you watch new lines in a log as they arrive?
+ tail -f app.log
- ls app.log
- rm app.log
! The -f option means follow.

# File Systems & Permissions
Linux has one tree that starts at `/`. Some places to know: `/etc` holds settings, `/var/log` logs, `/home` people's files, `/tmp` temporary files.

`ls -l` shows who may do what:

```
-rwxr-x--- 1 ada devs 2048 Mar 4 09:12 deploy.sh
```

After the first character come three groups of three: **owner** (`rwx`), **group** (`r-x`) and **others** (`---`). `r` is read, `w` is write, `x` is run. On a folder, `x` means permission to enter.

As numbers: r = 4, w = 2, x = 1. So `rwxr-x---` is 750.

```bash
chmod 640 config.yml        # owner reads and writes, group reads
chmod u+x deploy.sh         # let the owner run it
sudo chown ada:devs app/    # change owner and group
df -h                       # free disk space
du -sh * | sort -h          # what is taking it?
```

Never "fix" a problem with `chmod 777`. That lets every user on the machine change the file. Find out which user needs which access and give only that.

Private SSH keys must be `600`, or SSH refuses to use them.

A full disk causes strange failures. Check `df -h` early when a server behaves oddly.

? What does 640 allow?
+ Owner reads and writes, group reads, others nothing
- Everyone can do everything
- Only running the file
! 6 is 4+2, 4 is read, and 0 is nothing.
? Why avoid chmod 777?
+ Any user on the machine could change the file
- It deletes the file
- It is slow
! Give only the access that is needed.
? Which command shows free disk space?
+ df -h
- pwd
- chmod
! The -h option gives readable sizes.

# Shell Scripting (bash/sh)
A **shell script** is a file of commands, so you can repeat a job exactly.

```bash
#!/usr/bin/env bash
set -euo pipefail

src="${1:?Usage: backup.sh <folder>}"
dest="/backups/$(date +%F)-$(basename "$src").tar.gz"

if [[ ! -d "$src" ]]; then
  echo "Not a folder: $src" >&2
  exit 1
fi

tar -czf "$dest" "$src"
echo "Saved $dest"

find /backups -name "*.tar.gz" -mtime +14 -delete
```

The second line prevents much trouble: `-e` stops at the first error, `-u` treats an unset variable as an error, and `pipefail` notices failures inside pipes.

Always put variables in **double quotes**. Without them, a folder called `My Files` becomes two words, and `rm $file` may delete the wrong thing.

Every command returns an **exit code**: 0 for success, anything else for failure. Your script should do the same so other tools can tell.

Make it runnable with `chmod +x`, and check it with **ShellCheck**, which finds common mistakes. To run it each night, use `cron` or a systemd timer.

When a script passes about 100 lines or needs complicated data, move to Python.

? What does set -e do?
+ Stops the script at the first error
- Makes it faster
- Hides all messages
! Otherwise it would carry on after a failure.
? Why put variables in double quotes?
+ Values with spaces stay in one piece
- It is prettier
- It encrypts them
! Without quotes, they may be split into several words.
? What does an exit code of 0 mean?
+ Success
- Failure
- Zero lines were read
! Any other number signals a problem.

# Process Management
A **process** is a running program with its own number, the **PID**.

```bash
ps aux | grep node       # find it
top                      # live view; htop is friendlier
free -h                  # memory
kill 4312                # ask politely to stop (SIGTERM)
kill -9 4312             # force (SIGKILL), last resort
ss -tlnp                 # which program listens on which port?
```

Try plain `kill` first. It lets the program finish writing files and close connections. `-9` gives it no chance to tidy up.

A program started in your terminal ends when you leave. On servers, **systemd** starts services at boot and restarts them after a crash:

```ini
[Unit]
Description=Orders API
After=network.target

[Service]
User=app
WorkingDirectory=/srv/orders
ExecStart=/usr/bin/node server.js
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable --now orders
systemctl status orders
journalctl -u orders -f        # follow its logs
```

Note `User=app`: never run a service as root unless there is no other way.

If a process vanishes without a message, check `journalctl -k | grep -i oom`. Linux may have ended it because memory ran out.

? Why try kill before kill -9?
+ It lets the program close down properly
- It is shorter to type
- kill -9 only works on files
! A forced stop can lose data.
? What does systemd do for a service?
+ Starts it at boot and restarts it after a crash
- Writes its code
- Designs its logo
! You do not need to keep a terminal open.
? A process disappears without an error. What might have happened?
+ Linux ended it because memory ran out
- The screen was off
- It finished downloading
! Look for "oom" in the kernel log.

# Remote Access (SSH)
**SSH** gives you a secure command line on another computer. Use **keys**, not passwords: a private key that stays with you and a public key you put on the server.

```bash
ssh-keygen -t ed25519 -C "work laptop"
ssh-copy-id ada@203.0.113.10
ssh ada@203.0.113.10
scp report.pdf ada@203.0.113.10:/tmp/       # copy a file
```

Protect the private key with a passphrase, and never send it to anyone. If you need access to be given to you, send the file ending in `.pub`.

Save details in `~/.ssh/config`:

```
Host shop
  HostName 203.0.113.10
  User ada
  IdentityFile ~/.ssh/id_ed25519
```

Now `ssh shop` is enough.

A **tunnel** reaches something private: `ssh -L 5433:localhost:5432 shop` makes the server's database available on your own port 5433.

Secure the server: in `/etc/ssh/sshd_config` set `PasswordAuthentication no` and `PermitRootLogin no`. Keep your current session open while you test a new one, or you may lock yourself out.

Better still, do not open port 22 to the world. Cloud tools such as AWS Session Manager give access without it.

? Which key do you put on the server?
+ The public key
- The private key
- Both
! The private key never leaves your computer.
? What does PasswordAuthentication no achieve?
+ Password guessing no longer works
- Nobody can sign in
- Files are deleted
! Only people with an accepted key can get in.
? Why keep your current session open when changing SSH settings?
+ In case the new settings lock you out
- To save electricity
- SSH requires two windows
! You can still undo a mistake.

# IP Addressing & Subnets
Every device on a network has an **IP address**. An IPv4 address has four numbers from 0 to 255, such as `10.0.1.25`.

Some ranges are **private**, for use inside networks only: `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`.

**CIDR** notation gives a range. The number after the slash says how many of the 32 bits are fixed:

* `/16`: 65,536 addresses
* `/24`: 256
* `/28`: 16
* `/32`: exactly one

Each step up halves the size.

In the cloud you create a private network, called a **VPC** (or VNet), and divide it into **subnets**:

* `10.0.0.0/16`: the whole VPC
* `10.0.1.0/24`: public subnet, with a route to the internet, for the load balancer
* `10.0.11.0/24`: private subnet, for apps and databases

Repeat both in a second availability zone.

Machines in private subnets reach out, for updates, through a **NAT gateway**, but nobody can start a connection to them from outside.

Plan ahead: make the VPC generous, and never overlap ranges with networks you may join later. Changing addresses afterwards is painful. AWS also keeps five addresses in each subnet for itself.

? How many addresses are in a /24?
+ 256
- 24
- 65,536
! 32 − 24 leaves 8 bits, and 2 to the power 8 is 256.
? Where should a database usually go?
+ In a private subnet
- In a public subnet
- Outside the network
! It should not be reachable from the internet.
? What does a NAT gateway do?
+ Lets private machines reach out without being reachable
- Stores files
- Gives names to websites
! Connections can only start from inside.

# Firewalls & Security Groups
A **firewall** decides which traffic is let through, by address, port and direction. The basic rule is: **block everything, then allow what is needed**.

In AWS there are two kinds:

* **Security groups** belong to a machine. They only have "allow" rules and are **stateful**: if a request is allowed in, the reply may leave.
* **Network ACLs** belong to a subnet. They can allow or deny, and are **stateless**: you must allow the reply too.

For most work, security groups are enough.

A typical set-up:

* **Load balancer**: allow 443 from anywhere.
* **App**: allow 3000 only from the *load balancer's security group*.
* **Database**: allow 5432 only from the *app's security group*.

Referring to a group instead of addresses means that new servers work without a rule change.

Common ports: 22 SSH, 80 HTTP, 443 HTTPS, 3306 MySQL, 5432 PostgreSQL.

The classic mistake is opening 22 or a database port to `0.0.0.0/0`, which means the whole internet. Scanners find it within minutes.

A connection that **times out** usually means a firewall. One that is **refused** means you got there, but nothing is listening. That difference saves a lot of guessing.

? What does 0.0.0.0/0 mean in a rule?
+ Any address on the internet
- No address
- Only your computer
! Use it only for public services such as HTTPS.
? How should the database group allow the app?
+ By naming the app's security group as the source
- By opening the port to everyone
- By turning off the firewall
! New app servers are then covered automatically.
? A connection times out. What is the likely cause?
+ A firewall is dropping the traffic
- The service said no
- The password is wrong
! "Refused" would mean nothing is listening on that port.

# VPNs & Private Networking
A **VPN** builds an encrypted tunnel over the internet, so that distant places act as one private network.

* **Client VPN**: a person's laptop joins the company network. **WireGuard** is modern and simple; **OpenVPN** is older and very common.
* **Site-to-site VPN**: joins an office to the cloud, using **IPsec**.

To connect cloud networks:

* **Peering** joins two VPCs directly. It does not pass on: if A joins B and B joins C, A still cannot reach C.
* A **transit gateway** is a central hub for many networks.
* A **private endpoint** lets you use a cloud service, such as storage, without leaving the private network.
* A **dedicated line**, such as AWS Direct Connect, is a private cable with steady speed. It costs more and takes weeks to set up.

Address ranges must **not overlap**, so plan them early.

A VPN alone is not full security. Once inside, someone with stolen details might reach everything. **Zero trust** checks every request, whoever and wherever it comes from. Tools such as Tailscale and Cloudflare Access give people one app instead of the whole network.

For your own practice, two machines and WireGuard teach a lot in an afternoon.

? VPC A is peered with B, and B with C. Can A reach C?
+ No, peering does not pass on
- Yes, automatically
- Only at night
! You need direct peering or a transit gateway.
? What connects an office network to the cloud?
+ A site-to-site VPN
- A web browser
- A security group
! It joins whole networks rather than one laptop.
? What does zero trust mean?
+ Check every request, wherever it comes from
- Never hire anyone
- Allow anyone inside the office
! Being on the network does not prove you are safe.

# TLS/SSL Basics
**TLS** protects data as it travels. It is the S in HTTPS. **SSL** is the old, unsafe version, but the name lives on.

It gives three things: **encryption** (others cannot read it), **integrity** (nobody can change it unnoticed) and **authentication** (this really is that site).

A **certificate** links a domain name to a public key. A **certificate authority (CA)** that browsers trust signs it after checking that you control the domain.

**Let's Encrypt** gives certificates free:

```bash
sudo certbot --nginx -d example.com -d www.example.com
openssl s_client -connect example.com:443 -servername example.com </dev/null \
  | openssl x509 -noout -dates
```

The second command shows when a certificate ends. Expired certificates are a famous cause of outages, so **renew automatically and set an alert** as well. Their permitted lifetime is getting shorter, which makes renewing by hand impractical. In the cloud, AWS Certificate Manager and similar services do it for you.

Good settings: allow only TLS 1.2 and 1.3, send HTTP to HTTPS, and add an HSTS header when you are sure.

Remember that the padlock means the *connection* is private. It does not mean that the site is honest.

? What does a certificate link together?
+ A domain name and a public key
- A user and a password
- Two servers in one room
! A trusted authority signs this link.
? What is the best way to avoid an expired certificate?
+ Automatic renewal plus an alert
- A note in a diary
- Turning off HTTPS
! Automation can fail quietly, so the alert matters too.
? Does the padlock prove a site is honest?
+ No, only that the connection is encrypted
- Yes, always
- Yes, if it is green
! Scam sites can have certificates as well.

# Identity & Access Management
**IAM** controls **who** can do **what** to **which** resources.

* **User**: a person. Better, let people sign in through your company account (single sign-on).
* **Group**: a set of users with the same rights.
* **Role**: rights that a person or service takes on for a short time, with temporary keys.
* **Policy**: the rules, usually in JSON.

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::evolve-receipts/*"
  }]
}
```

This lets someone read and write objects in one bucket, and nothing else. An explicit **Deny** always beats an Allow.

The main principle is **least privilege**: give only what is needed. `"Action": "*"` is convenient on Monday and a disaster on Friday.

Habits that prevent most incidents:

* Turn on **MFA** for everyone. Lock the **root** account away and do not use it for daily work.
* Give servers and functions **roles**, not saved keys.
* Never put keys in code. Bots find keys on GitHub within minutes.
* Remove leavers the same day, and review rights regularly.

? A server needs to read from storage. What should you give it?
+ A role with that single permission
- Your own password
- The root account's keys
! Roles use temporary keys that nobody has to store.
? One policy allows an action and another denies it. What happens?
+ It is denied
- It is allowed
- It is decided at random
! An explicit deny always wins.
? What is least privilege?
+ Giving only the access that is needed
- Giving everyone the same access
- Having no users
! It limits the harm if an account is stolen.

# IaC Concepts & Benefits
**Infrastructure as code (IaC)** means describing servers, networks and databases in files instead of clicking in a web console.

Why it matters:

* **Repeatable**: test and production are built from the same files.
* **Reviewed**: changes go through a pull request.
* **History**: Git shows who changed what, when and why.
* **Recovery**: rebuild after a disaster by running it again.
* **Documentation**: the files show what really exists.

Two styles: **declarative** says *what* you want ("two servers"), and the tool works out the steps. Terraform and CloudFormation work this way. **Imperative** says *how*, step by step, as a shell script does.

A good tool is **idempotent**: run it twice, and the second time nothing changes, because everything is already as described.

**Drift** is when someone changes something by hand and reality no longer matches the files. Avoid it by agreeing on one rule: no manual changes in production. Run a regular check to catch it.

**Configuration tools** such as Ansible are related: they set up what is *inside* a machine.

Start with one small thing, such as a storage bucket. Automate the next one you need, not everything at once.

? What does idempotent mean?
+ Running it again changes nothing if all is already right
- It runs only once
- It cannot fail
! The result is the same however often you run it.
? What is drift?
+ Real infrastructure no longer matches the code
- A slow network
- A type of server
! It usually comes from manual changes.
? Which style describes the wanted result rather than the steps?
+ Declarative
- Imperative
- Manual
! The tool works out how to get there.

# Terraform Basics
**Terraform** creates infrastructure at almost any provider from files ending in `.tf`. **OpenTofu** is an open-source version with nearly the same commands.

```hcl
terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}

provider "aws" {
  region = var.region
}

variable "region" {
  type    = string
  default = "eu-west-1"
}

resource "aws_s3_bucket" "receipts" {
  bucket = "evolve-receipts-demo"
  tags   = { project = "evolve", env = "dev" }
}

output "bucket_name" {
  value = aws_s3_bucket.receipts.bucket
}
```

The daily routine:

```bash
terraform init       # download providers
terraform fmt        # tidy the layout
terraform validate   # check for mistakes
terraform plan       # show what would change
terraform apply      # do it
terraform destroy    # remove everything
```

**Always read the plan.** `+` creates, `~` changes, `-` deletes, and `-/+` means **delete and create again**. On a database that last one means losing the data. Add `lifecycle { prevent_destroy = true }` to things you cannot lose.

Commit `.terraform.lock.hcl` so everyone uses the same provider versions. Do not commit the `.terraform` folder or state files.

? What does terraform plan do?
+ Shows what would change without changing it
- Deletes everything
- Creates the resources
! Read it before you apply.
? What does -/+ mean in a plan?
+ The resource will be deleted and created again
- Nothing will change
- A price increase
! On a database this can destroy data.
? Which file should be committed?
+ .terraform.lock.hcl
- terraform.tfstate
- The .terraform folder
! It keeps provider versions the same for everyone.

# State Management
Terraform remembers what it created in a **state** file. It links `aws_s3_bucket.receipts` in your code to the real bucket. Without it, Terraform would think nothing exists.

By default, state is a file on your computer. In a team that fails: two people have different versions, and one lost laptop loses the lot. Use a **remote backend**:

```hcl
terraform {
  backend "s3" {
    bucket       = "evolve-terraform-state"
    key          = "shop/prod.tfstate"
    region       = "eu-west-1"
    encrypt      = true
    use_lockfile = true
  }
}
```

**Locking** stops two people applying at once. (`use_lockfile` needs Terraform 1.10 or later; older set-ups use a DynamoDB table.)

State can contain **secrets in plain text**, such as database passwords. So encrypt it, limit who can read it, turn on versioning for recovery, and never commit it to Git.

Useful commands:

```bash
terraform state list
terraform import aws_s3_bucket.old my-old-bucket    # manage something that exists
terraform state mv aws_instance.a aws_instance.b    # after renaming
```

Never edit the file by hand. Keep separate states for development and production, and split large systems, so a mistake stays small.

? What does the state file do?
+ Links your code to the real resources
- Stores your notes
- Speeds up the internet
! Terraform uses it to work out what must change.
? Why use locking?
+ To stop two people changing things at the same time
- To hide the code
- To save money
! Two runs at once could damage the state.
? Why must state not go into Git?
+ It can contain secrets in plain text
- Git cannot store JSON
- It is too short
! Use an encrypted remote backend.

# Modular Infrastructure
A **module** is a reusable group of resources, like a function. You give it inputs and get outputs.

```hcl
module "shop_network" {
  source = "./modules/network"

  name       = "shop"
  cidr_block = "10.0.0.0/16"
  zones      = ["eu-west-1a", "eu-west-1b"]
}

resource "aws_instance" "app" {
  ami           = var.ami_id
  instance_type = "t3.micro"
  subnet_id     = module.shop_network.private_subnet_ids[0]
}
```

A module folder normally has `main.tf` (resources), `variables.tf` (inputs), `outputs.tf` and a `README`.

The benefits: a good pattern is written once, test and production stay alike, and others can use it without knowing every detail.

A common layout:

```
modules/network/
modules/database/
environments/dev/main.tf
environments/prod/main.tf
```

Each environment calls the same modules with different sizes.

Advice:

* **Fix versions** of shared modules, so an update cannot surprise you: `version = "5.8.1"`.
* Keep a module to one purpose.
* Do not wrap a single resource in a module; it only adds a layer.
* Avoid 40 inputs. If everything can be changed, it is not saving anyone effort.

The Terraform Registry offers ready ones. Read the code before you trust it with your account.

? What is a module most like?
+ A function with inputs and outputs
- A password
- A log file
! You reuse it with different values.
? Why fix the version of a shared module?
+ So updates do not change your infrastructure unexpectedly
- Newer ones cost more
- Old ones are always better
! You choose when to upgrade.
? When is a module unnecessary?
+ When it wraps a single resource
- When used in three places
- When it builds a network
! It adds a layer without saving effort.

# CloudFormation Overview
**CloudFormation** is AWS's own tool for infrastructure as code. You write a **template** in YAML or JSON, and AWS creates a **stack** from it.

```yaml
AWSTemplateFormatVersion: "2010-09-09"
Parameters:
  Env:
    Type: String
    AllowedValues: [dev, prod]
Resources:
  Receipts:
    Type: AWS::S3::Bucket
    DeletionPolicy: Retain
    Properties:
      BucketName: !Sub "evolve-receipts-${Env}"
Outputs:
  BucketName:
    Value: !Ref Receipts
```

```bash
aws cloudformation deploy --template-file receipts.yml \
  --stack-name receipts-dev --parameter-overrides Env=dev
```

Compared with Terraform:

* AWS keeps the state, so there is no file to look after.
* If an update fails, it **rolls back** automatically.
* It works only with AWS; Terraform covers many providers.
* A **change set** plays the part of `terraform plan`.

`DeletionPolicy: Retain` keeps the bucket even if the stack is deleted. Use it for data.

**CDK** lets you write in TypeScript or Python and generates the template. **SAM** makes serverless apps shorter.

Azure has **Bicep** for the same purpose. Choose by your team: AWS only, either will do; several providers, Terraform.

? What is a CloudFormation stack?
+ The resources created from one template
- A pile of servers
- A type of database
! They are updated and deleted together.
? What happens if a stack update fails?
+ It rolls back to the previous state
- It deletes the account
- It leaves everything half done
! This is automatic by default.
? What does DeletionPolicy: Retain do?
+ Keeps the resource when the stack is deleted
- Deletes it faster
- Makes it free
! It protects important data.

# CI/CD Concepts
**Continuous integration (CI)** means that everyone merges small changes often, and each is built and tested automatically. **Continuous delivery (CD)** means the software is always ready to release at the press of a button. **Continuous deployment** goes further: every change that passes goes live by itself.

A typical pipeline:

* **Commit** starts it.
* **Build** the app once.
* **Test**: quick tests first.
* **Scan** for security problems.
* **Deploy to staging** and check.
* **Deploy to production**, then watch.

Rules that make it work:

* **Build once, deploy the same package everywhere.** Building again for production means releasing something you have not tested.
* **Keep it quick.** Under about ten minutes, or people will avoid it.
* **A broken main branch comes first.** Everyone stops until it is green.
* Keep settings outside the package, so only they differ between environments.

Why does it help? Small changes are easy to understand and easy to undo. Releasing fifty changes at once every three months is hard and frightening.

Measure progress with the **DORA** metrics: how often you deploy, how long a change takes to go live, how many changes fail, and how quickly you recover.

? What is the difference between continuous delivery and continuous deployment?
+ Deployment goes live automatically; delivery waits for a person
- They are the same
- Delivery has no tests
! Both keep the software ready to release.
? Why build only once?
+ So production runs exactly what was tested
- To save disk space
- Building twice is illegal
! A second build might differ.
? Why are small releases safer?
+ They are easier to understand and undo
- They need no tests
- They use less electricity
! If something breaks, there are few suspects.

# Pipeline as Code
**Pipeline as code** keeps the pipeline in a file beside the project, so it has history and review like everything else. In **GitHub Actions** it lives in `.github/workflows/`:

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./scripts/deploy.sh
        env:
          API_TOKEN: ${{ secrets.API_TOKEN }}
```

**Jobs** run at the same time unless `needs` says otherwise. **Steps** run in order.

Security matters, because a pipeline holds the keys to production:

* Give the smallest `permissions`.
* Keep secrets in the secret store, never in the file.
* Prefer **OIDC**, which gives short-lived cloud access with no stored key.
* Fix third-party actions to a full commit ID, as tags can be moved.

Keep the real work in scripts, so you can run them on your own machine.

? What does needs: test do?
+ Runs the job only after test has succeeded
- Runs both at once
- Deletes the tests
! Without it, jobs run side by side.
? Where do secrets belong?
+ In the pipeline's secret store
- In the workflow file
- In a code comment
! Anything in the repository can be read by others.
? Why fix a third-party action to a commit ID?
+ A tag can be moved to different code
- It runs faster
- Tags are too long
! A commit ID always points at the same code.

# Popular CI/CD Tools
* **GitHub Actions**: built into GitHub, with thousands of ready actions. A sensible default if your code is there.
* **GitLab CI/CD**: part of GitLab, with one file, `.gitlab-ci.yml`. Strong when you want everything in one product.
* **Jenkins**: old, free and very flexible. You run and update it yourself, and its many plug-ins need care. Still common in large companies.
* **CircleCI**, **Buildkite**, **Azure DevOps**: solid alternatives.
* **Argo CD** and **Flux**: for Kubernetes, using **GitOps**.

In **GitOps**, a Git repository describes what should be running. A tool inside the cluster keeps comparing and corrects any difference. To release, you merge; to undo, you revert. The pipeline does not need the cluster's keys.

A **runner** is the machine that carries out the job. Hosted runners are ready-made and fresh each time. Your own can be quicker or reach private networks, but you must keep them safe. Never let public pull requests run on them.

How to choose: where is your code, who will look after it, and what does it cost at your scale? For most teams the best tool is the one already beside the code. Concepts matter more than brands.

? Which tool must you host and update yourself?
+ Jenkins
- GitHub Actions with hosted runners
- Gmail
! It offers flexibility in return for upkeep.
? How do you undo a release in GitOps?
+ Revert the change in Git
- Restart your laptop
- Edit the server by hand
! The cluster follows whatever Git says.
? What is a runner?
+ The machine that carries out pipeline jobs
- A fast employee
- A log file
! It can be hosted for you or your own.

# Automated Testing
Tests in the pipeline decide whether a change may continue. Arrange them so that quick ones run first:

* **Lint and type checks**: seconds.
* **Unit tests**: small pieces, seconds to a minute or two.
* **Integration tests**: with a real database in a container, minutes.
* **End-to-end tests**: a few vital journeys.
* **Smoke tests**: after release, "is it alive?"

Add security checks: **dependency scanning** for known flaws, **secret scanning**, static analysis (**SAST**) and container image scanning.

```yaml
services:
  postgres:
    image: postgres:17
    env:
      POSTGRES_PASSWORD: test
    ports: ["5432:5432"]
    options: >-
      --health-cmd "pg_isready"
      --health-interval 5s
      --health-retries 10
```

This gives GitHub Actions a real database for the length of the job.

A **flaky** test sometimes passes and sometimes fails with no change. It teaches people to press "run again" and ignore real failures. Fix it or take it out until it is fixed, with a task and a date.

**Coverage** shows which lines ran, not whether they were checked. Do not chase 100 percent. Ask instead: if I broke this, would a test fail?

? Which tests should run first?
+ The quickest, such as linting and unit tests
- End-to-end tests
- Smoke tests
! You find out about simple problems in seconds.
? Why are flaky tests harmful?
+ People begin to ignore real failures
- They use colours
- They are too fast
! Trust in the pipeline is lost.
? What does code coverage tell you?
+ Which lines ran during the tests
- That there are no bugs
- How fast the code is
! A line can run without its result being checked.

# Deployment Strategies
How do you replace a running version without disturbing people?

* **Recreate**: stop the old, start the new. Simple, with downtime.
* **Rolling**: replace a few at a time. No downtime, but both versions run together for a while.
* **Blue-green**: keep two full environments. Prepare the new one, then switch all the traffic. You can go back at once, but need double the capacity for a time.
* **Canary**: send 5 percent of traffic to the new version, watch, then 25, 50, 100. Limits the harm, but needs good monitoring.
* **Feature flags**: release the code switched off and turn it on for chosen people later. This separates **deploying** from **releasing**.

The database is the hard part, since old and new code use it at the same time. Use **expand and contract**:

* Add the new column. Old code ignores it.
* Release code that writes both and reads the new one.
* Copy the old data across.
* Later, remove the old column.

Never rename a column in one step.

Before any release, know how you will **roll back** and how you will *notice* that you need to. A rollback you have never tried is only a hope.

? Which strategy sends a small share of traffic to the new version first?
+ Canary
- Recreate
- Blue-green
! Few people are affected if it fails.
? What is the main advantage of blue-green?
+ You can switch back at once
- It needs half the servers
- It avoids testing
! The old environment is still there.
? Why not rename a database column in one step?
+ Old code still running would fail
- Databases forbid it
- It costs money
! Add the new one, move over, then remove the old.

# Docker Basics
A **container** packs an app with everything it needs, so that it runs the same on your laptop and on a server. It shares the host's kernel, so it is lighter than a virtual machine and starts in moments.

An **image** is the template, and a **container** is a running copy of it. A **Dockerfile** describes how to build the image:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
docker build -t orders:1.0 .
docker run -d --name orders -p 8080:3000 orders:1.0
docker logs -f orders
docker exec -it orders sh        # look inside
docker stop orders && docker rm orders
```

`-p 8080:3000` means port 8080 on your computer leads to 3000 inside.

**Order matters.** Docker keeps each step as a layer and reuses it if nothing changed. Copying `package.json` before the rest means a code change does not install everything again.

Containers are **disposable**. Files written inside vanish with them, so use a **volume** for data: `-v pgdata:/var/lib/postgresql/data`.

For several containers together, use **Docker Compose**: one `compose.yml` and `docker compose up`.

? What is the difference between an image and a container?
+ An image is the template; a container is a running copy
- They are the same
- A container is always larger
! You can start many containers from one image.
? Why copy package.json before the rest of the code?
+ So installing is skipped when only code changes
- It is alphabetical
- Docker requires it
! Unchanged layers are reused.
? What does -p 8080:3000 do?
+ Links port 8080 on the host to 3000 in the container
- Opens 8,080 containers
- Limits memory
! The host's port comes first.

# Container Images & Registries
A **registry** stores images: Docker Hub, GitHub Container Registry (`ghcr.io`), Amazon ECR, Google Artifact Registry.

```bash
docker tag orders:1.0 ghcr.io/evolve/orders:1.0
docker push ghcr.io/evolve/orders:1.0
```

**Tags** are only labels and can move. `latest` is simply a default name, not a promise that it is newest. In production, use an exact version or the commit ID, so you know what is running and can go back. A **digest** (`@sha256:...`) never changes.

Keep images small: they start faster and have less to attack. A **multi-stage** build leaves the tools behind:

```dockerfile
FROM node:22 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
```

Only the finished files go into the second image.

For safety:

* Start from official or trusted images, and rebuild often to get fixes.
* **Scan**: `trivy image orders:1.0`.
* Do not run as root.
* Never copy secrets in. They stay in the layers even if a later step deletes them.
* Add a `.dockerignore` with `.git`, `node_modules` and `.env`.

? Why avoid the latest tag in production?
+ You cannot be sure which version is running
- It is slower
- It costs more
! Use an exact version or commit ID.
? What is the purpose of a multi-stage build?
+ Leaving build tools out of the final image
- Running two apps
- Building at night
! The result is smaller and safer.
? You delete a secret in a later step of a Dockerfile. Is it gone?
+ No, it is still in an earlier layer
- Yes, completely
- Yes, after a week
! Never copy secrets into an image.

# Kubernetes Fundamentals
**Kubernetes** (K8s) runs containers across many machines. You tell it what you want, "three copies of this app", and it keeps making that true: it restarts failures, moves work from broken machines and adds copies under load.

A **cluster** has two parts:

* The **control plane** makes decisions. It includes the **API server** (everything goes through it), **etcd** (the store of what should exist), the **scheduler** (chooses a machine) and **controllers** (close the gap between wanted and real).
* **Worker nodes** run your containers. Each has a **kubelet**, which carries out instructions.

You work through `kubectl`:

```bash
kubectl get nodes
kubectl apply -f app.yaml
kubectl get pods -o wide
kubectl describe pod orders-7d9f     # events are at the bottom
kubectl logs orders-7d9f --previous  # logs from before a crash
```

**Namespaces** divide a cluster, for example by team.

To learn, run **kind** or **minikube** on your laptop. In real use, take a managed service (EKS, GKE, AKS), which looks after the control plane.

Ask whether you need it at all. For one website or a small team, a PaaS or Cloud Run is far less work. Kubernetes pays off with many services and people to run them.

? What does Kubernetes do when a container crashes?
+ Starts a replacement
- Sends a letter
- Shuts down the cluster
! It keeps reality equal to what you asked for.
? Which part chooses the machine for new work?
+ The scheduler
- etcd
- kubectl
! etcd stores the wanted state.
? A small team runs one website. What is usually sensible?
+ A simpler platform such as a PaaS
- A large Kubernetes cluster
- Three clouds at once
! Kubernetes brings a lot of upkeep.

# Pods, Services, Deployments
Three objects do most of the work.

* A **Pod** is the smallest unit: one container, or a few that belong together. Pods come and go, and their addresses change.
* A **Deployment** keeps a number of identical pods running and handles updates.
* A **Service** gives them one steady name and shares the traffic.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: orders }
spec:
  replicas: 3
  selector: { matchLabels: { app: orders } }
  template:
    metadata: { labels: { app: orders } }
    spec:
      containers:
        - name: orders
          image: ghcr.io/evolve/orders:1.0
          ports: [{ containerPort: 3000 }]
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { memory: 256Mi }
          readinessProbe:
            httpGet: { path: /healthz, port: 3000 }
---
apiVersion: v1
kind: Service
metadata: { name: orders }
spec:
  selector: { app: orders }
  ports: [{ port: 80, targetPort: 3000 }]
```

**Labels** connect them: the service sends traffic to pods with `app: orders`. If a service gets no traffic, compare the labels first.

Other pods now reach it at `http://orders`. For the outside world, add an **Ingress** or a Gateway.

**ConfigMaps** hold settings and **Secrets** hold passwords. Secrets are only encoded by default, not encrypted, so limit access.

? Why use a Service rather than a pod's address?
+ Pods are replaced and their addresses change
- Pods have no address
- Services are free
! The service's name stays the same.
? How does a Service find its pods?
+ By matching labels
- By age
- By alphabetical order
! A wrong label means no traffic.
? What does a Deployment do?
+ Keeps the wanted number of pods running and updates them
- Stores passwords
- Draws charts
! You rarely create pods directly.

# Scaling & Rolling Updates
**Scaling** by hand: `kubectl scale deployment orders --replicas=5`. Automatically, with a **HorizontalPodAutoscaler**:

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: orders }
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: orders }
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: { type: Utilization, averageUtilization: 70 }
```

The percentage is of the CPU **requested**, so requests must be set. A **cluster autoscaler** adds machines when pods no longer fit.

**Rolling updates** happen when you change the image:

```bash
kubectl set image deployment/orders orders=ghcr.io/evolve/orders:1.1
kubectl rollout status deployment/orders
kubectl rollout undo deployment/orders
```

New pods start, and old ones stop as the new become ready. **Probes** make this safe:

* **Readiness**: may it receive traffic? If not, it is left out.
* **Liveness**: is it stuck? If so, it is restarted. Do not check the database here, or one database problem will restart every pod.
* **Startup**: gives slow apps time to begin.

Handle **SIGTERM** in your app: stop taking new requests, finish the current ones, then exit. Otherwise each update loses a few.

? What does a readiness probe decide?
+ Whether a pod receives traffic
- Whether the code is well written
- How much a pod costs
! Pods that are not ready are left out.
? How do you undo a bad update?
+ kubectl rollout undo
- kubectl delete nodes
- Rebuild the cluster
! It returns to the previous version.
? Why keep the database out of the liveness check?
+ A database problem would restart every pod
- Databases have no address
- It would be too quick
! Restarting the app does not repair the database.

# Metrics & Monitoring Tools
**Metrics** are numbers over time: requests per second, memory used, errors. They answer "is something wrong?"

Begin with the four **golden signals** for each service:

* **Latency**: how long requests take
* **Traffic**: how many there are
* **Errors**: how many fail
* **Saturation**: how full it is

For latency, use **percentiles**, not averages. A p95 of 800 ms means 95 percent of requests were faster and 5 percent slower. An average hides those unlucky people.

**Prometheus** collects metrics by visiting each service's `/metrics` page. **Grafana** draws them. In PromQL:

```
sum(rate(http_requests_total{status=~"5.."}[5m]))
  / sum(rate(http_requests_total[5m]))

histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))
```

The first is the share of errors, the second the p95.

Alternatives: CloudWatch (AWS), Datadog, New Relic.

Dashboards should answer a question quickly. Put the golden signals at the top and details below.

Avoid labels with endless values, such as user IDs. Each combination is stored as a separate series, and this **high cardinality** can bring Prometheus down.

Also check from **outside**, as a user would. Your server may feel fine while its domain name does not work.

? Which are the four golden signals?
+ Latency, traffic, errors and saturation
- CPU, price, colour and size
- Red, green, blue and yellow
! They describe the health of most services.
? What does a p95 of 800 ms mean?
+ 95 percent of requests took 800 ms or less
- Every request took 800 ms
- 95 requests failed
! The slowest 5 percent took longer.
? Why not use user ID as a metric label?
+ It creates a huge number of separate series
- IDs are secret in every case
- Labels must be colours
! Put such details in logs instead.

# Log Aggregation
**Logs** record what happened. With many containers that come and go, you cannot sign in to each, so send them all to one searchable place.

Common set-ups: **Loki** with Grafana; **Elasticsearch** or OpenSearch with Kibana; or cloud services such as CloudWatch Logs. A small agent on each machine, for example **Fluent Bit** or Grafana Alloy, collects and forwards them.

Write logs as **JSON**, one event per line, so you can filter by field:

```json
{"time":"2026-03-04T09:12:07Z","level":"error","service":"orders",
 "request_id":"8f3c","msg":"payment failed","reason":"timeout","ms":5003}
```

(In a real file this would be a single line.)

In containers, write to **standard output**, not to a file, and let the platform collect it.

Good practice:

* Use levels well: `error` means someone should look; `info` marks normal events; `debug` is usually off.
* Pass a **request ID** through every service, so one search shows the whole story.
* Use UTC for times.
* Never log passwords, tokens, card numbers or unnecessary personal data.

Logs can become the largest part of the bill. Set how long to keep each kind: perhaps 14 days for debugging and longer for security records where the law requires it.

? Why write logs as JSON?
+ So you can search and filter by field
- They look prettier
- They take no space
! Free text is much harder to query.
? What does a request ID allow?
+ Following one request across several services
- Signing in faster
- Deleting old logs
! One search shows the full path.
? Where should an app in a container write its logs?
+ To standard output
- To a file inside the container
- To an email
! Files inside vanish with the container.

# Alerting & Incident Response
An **alert** should mean: a person must act, now. If nobody needs to, it is a report.

Alert on **symptoms** people feel ("checkout is failing") rather than causes ("CPU is at 85 percent"). High CPU with happy users is not an emergency. Too many alerts cause **alert fatigue**, and the real one is missed.

```yaml
groups:
  - name: orders
    rules:
      - alert: OrdersHighErrorRate
        expr: |
          sum(rate(http_requests_total{job="orders",status=~"5.."}[5m]))
            / sum(rate(http_requests_total{job="orders"}[5m])) > 0.05
        for: 10m
        labels: { severity: page }
        annotations:
          summary: "More than 5% of order requests are failing"
          runbook: "https://wiki.example.com/runbooks/orders-errors"
```

`for: 10m` ignores short blips. The **runbook** says what to check first.

During an incident:

* **Say it openly** and give one person the lead.
* **Restore service first**: roll back, switch off the feature, add capacity. Find the cause later.
* **Keep people informed** at regular times, even with "still working on it".
* **Write notes** with times.

Afterwards hold a **blameless review**. Ask what made the mistake easy and which change would prevent it. Give each action an owner and a date.

Share on-call duty fairly, and count night calls as a problem to solve.

? Which is the better alert?
+ Checkout requests are failing
- CPU is at 85 percent
- A new user signed up
! It describes harm to users.
? What comes first during an incident?
+ Restoring the service
- Finding who made the mistake
- Writing the final report
! Rolling back is often the quickest way.
? What is a blameless review for?
+ Improving the system so it is less likely to happen again
- Choosing who to punish
- Hiding the event
! People share facts when they are not afraid.

# Tracing & Observability
**Observability** means being able to understand what is happening inside a system from the outside, including problems nobody predicted. It rests on three kinds of data:

* **Metrics**: is something wrong?
* **Traces**: where is it wrong?
* **Logs**: why?

A **trace** follows one request through every service. It is made of **spans**, each with a start and a length:

```
POST /checkout                1,240 ms
├─ auth.check                    15 ms
├─ orders.create                 80 ms
│  └─ INSERT orders              12 ms
└─ payment.charge             1,130 ms   ← here
```

One look shows where the time goes. Without it, three teams would each prove that their own part is fine.

**OpenTelemetry** is the open standard. You add its library once and can send data to Jaeger, Grafana Tempo, Datadog and others.

```bash
npm install @opentelemetry/api @opentelemetry/auto-instrumentations-node
OTEL_SERVICE_NAME=orders node --require @opentelemetry/auto-instrumentations-node/register server.js
```

This records web and database calls without changing your code. Each service passes on a `traceparent` header, which joins the spans together.

Keeping every trace is expensive. **Sample** a few percent, but keep all the errors and slow ones.

Put the trace ID in your logs, so you can jump from one to the other.

? What does a trace show?
+ The path and timing of one request across services
- The number of visitors
- The price of each server
! It shows where the time was spent.
? What is OpenTelemetry?
+ An open standard for collecting telemetry
- A type of telescope
- A cloud provider
! You can change the tool that stores the data later.
? Which traces should you always keep when sampling?
+ Errors and slow requests
- The fastest ones
- Those from Mondays
! They are the ones you will need to study.

# Cost Management Tools
In the cloud, anyone who can create a server can spend money. So costs need watching like any other measure.

Each provider has tools: **AWS Cost Explorer**, **Microsoft Cost Management** and **Google Cloud Billing** reports. They group spending by service, day, project and tag. For Kubernetes, **OpenCost** divides the bill by namespace. **Infracost** shows the price of a Terraform change in the pull request, before it is built.

Where the money usually goes:

* **Compute**: machines that run all the time.
* **Databases**: often larger than needed.
* **Storage**: old backups, disks attached to nothing.
* **Data transfer**: egress to the internet and between zones. Easy to overlook.
* **Logs and monitoring**.

Look for what **changed**, rather than only at the total. Sort by the largest increase since last month.

Ways to pay: **on demand** (flexible, dearest), **commitments** of one or three years (much cheaper for steady use) and **spot** machines (cheapest, but can be taken back at short notice; good for jobs that can restart).

Use the provider's **pricing calculator** before building. Work out the cost for one customer or one order; it tells you whether growth will help or hurt.

? Which cost is easy to overlook?
+ Data leaving the cloud
- The monthly total
- The number of users
! Egress often appears as a surprise.
? What suits a job that can be stopped and restarted?
+ Spot machines
- A three-year commitment
- The largest on-demand machine
! They are cheap but may be taken back.
? What does Infracost do?
+ Shows the cost of a Terraform change before it is built
- Pays the bill
- Deletes servers
! The team can discuss cost in the review.

# Resource Optimization
The cheapest resource is one you do not run. Work in this order.

**1. Remove waste.** Disks attached to nothing, old snapshots, unused addresses, forgotten test systems.

```bash
aws ec2 describe-volumes --filters Name=status,Values=available \
  --query "Volumes[].{id:VolumeId,gb:Size}" --output table
```

This lists disks that no machine uses. Check with the owner, and take a snapshot if in doubt, before deleting.

**2. Switch off.** Development systems used 50 hours a week do not need to run for 168. A schedule saves about 70 percent.

**3. Right-size.** If a machine uses 8 percent of its CPU at the busiest time, take a smaller one. Look at several weeks, including memory and month end, and change one step at a time. AWS Compute Optimizer makes suggestions.

**4. Scale automatically** with demand.

**5. Choose better types.** Newer or ARM machines (such as AWS Graviton) often do more for less. Test first.

**6. Move old files** to cheaper storage with lifecycle rules. Mind the cost of getting them back.

**7. Then commit** to a discount. If you commit first, you lock in the waste.

Cost is not everything. Do not remove the second zone or the backups to save a little; one bad day costs more. Improving a slow query may save more than any of this.

? What should you do before buying a long-term discount?
+ Remove waste and choose the right sizes
- Double the servers
- Nothing
! Otherwise you commit to paying for waste.
? A development system is used 50 hours a week. What saves the most with little effort?
+ Turning it off outside working hours
- Buying a faster disk
- Moving it to another country
! A week has 168 hours.
? What should you never cut just to save money?
+ Backups
- Unused disks
- Forgotten test servers
! Losing data costs far more.

# Billing Alerts
A bill can grow for weeks before anyone looks. A loop that calls itself, a leaked key used to mine cryptocurrency, or a forgotten large machine can cost thousands. Set alerts **before** you build anything.

In AWS, create a **budget** with several thresholds:

```hcl
resource "aws_budgets_budget" "monthly" {
  name         = "monthly-total"
  budget_type  = "COST"
  limit_amount = "50"
  limit_unit   = "USD"
  time_unit    = "MONTHLY"

  dynamic "notification" {
    for_each = [50, 80, 100]
    content {
      comparison_operator        = "GREATER_THAN"
      threshold                  = notification.value
      threshold_type             = "PERCENTAGE"
      notification_type          = "ACTUAL"
      subscriber_email_addresses = ["cloud-costs@example.com"]
    }
  }
}
```

Add a **forecast** alert too, which warns if you are *on the way* to passing the limit.

**Anomaly detection** learns your normal pattern and reports sudden changes, which a monthly limit might notice too late.

Know the limits. Budgets usually **warn but do not stop** spending, and billing data can be hours old. To stop, you need automation or strict **quotas**, for example on the number of machines.

Send alerts to a shared channel, not to one person who may be on holiday. When one arrives, find out what changed and since when. If you suspect a stolen key, disable it first.

? Does a budget normally stop spending at the limit?
+ No, it only warns you
- Yes, always
- Yes, on weekends
! You need automation or quotas to stop it.
? What does a forecast alert tell you?
+ You are likely to pass the limit this month
- The weather
- The final bill for last year
! You hear about it while you can still act.
? You think a leaked key is causing the cost. What comes first?
+ Disable the key
- Wait for the bill
- Raise the budget
! Stop the harm, then investigate.

# Tagging & Resource Organization
A **tag** is a name and value attached to a resource, such as `env = prod`. Without tags, a bill with 900 lines says nothing about who should act.

Start with a small required set:

* `project`: what is it for?
* `env`: dev, staging or prod
* `owner`: a **team**, not a person who may leave
* `managed-by`: terraform or manual

Agree on the exact spelling. `Prod`, `prod` and `production` are three different values to a computer.

Let code do it. In Terraform, once for everything:

```hcl
provider "aws" {
  region = "eu-west-1"
  default_tags {
    tags = {
      project    = "shop"
      env        = "prod"
      owner      = "team-payments"
      managed-by = "terraform"
    }
  }
}
```

To appear in AWS cost reports, tags must also be **activated** in the billing settings, and they do not apply to the past.

Above tags come **accounts** (AWS), **subscriptions** (Azure) or **projects** (Google). Separate production from development at this level. It limits the harm of a mistake and makes both access and costs clear.

Use names that show the purpose: `shop-prod-orders-db`. Do not put secrets or personal data in names or tags, since many people and tools can see them.

? What is the best value for an owner tag?
+ A team
- A person's private phone number
- "admin"
! People leave; teams stay.
? Why agree on exact tag values?
+ prod and Production count as different values
- Tags cost money per letter
- Only numbers are allowed
! Mixed spelling splits the reports.
? What separates production from development most strongly?
+ Different accounts or projects
- Different colours
- A comment in the code
! A mistake in one cannot touch the other.

# FinOps Basics
**FinOps** brings engineers, finance and business people together to get the most value from cloud spending. The aim is not the lowest bill; it is to know what you pay for and decide on purpose.

It runs in three repeated phases:

* **Inform**: make costs visible, by team and product.
* **Optimise**: remove waste, choose sizes, buy commitments.
* **Operate**: make it a habit, with goals, reviews and automation.

Why together? Finance sees the bill but not the reason. Engineers make the choices but seldom see the price.

The most useful idea is **unit cost**. If the bill rises from $10,000 to $15,000 while orders rise from 100,000 to 200,000, the cost per order has *fallen* from 10 cents to 7.5. That is good news, although the total looks bad.

**Showback** tells teams what they spend. **Chargeback** takes it from their budget. Begin with showback; it often changes behaviour by itself.

A simple start:

* Send each team its weekly cost.
* Hold a 30-minute monthly review: what changed, and why?
* Put the estimated cost in design documents.
* Celebrate savings, and do not punish honest mistakes.

Compare the saving with the time it takes. Two days of work to save $5 a month is a loss.

? The bill rises 50 percent while orders double. What happened to the cost per order?
+ It fell
- It rose
- It stayed the same
! 1.5 divided by 2 is 0.75 of the earlier cost.
? What is showback?
+ Telling teams what they spend
- Taking money from their budget
- Hiding the bill
! Chargeback actually bills them.
? What is the aim of FinOps?
+ The best value from cloud spending
- The lowest bill at any price
- Stopping use of the cloud
! Spending more can be right if it brings more value.

# GitOps with Argo CD
With **GitOps**, a Git repository describes what should be running, and software keeps the cluster the same as the repository. Nobody runs commands on production by hand.

**Argo CD** is a popular tool for Kubernetes. (Flux is another.) You point it at a folder:

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: shop
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/kora/deploy
    targetRevision: main
    path: shop/production
  destination:
    server: https://kubernetes.default.svc
    namespace: shop
  syncPolicy:
    automated: { prune: true, selfHeal: true }
```

`selfHeal` puts things back if someone changes the cluster directly. `prune` removes what you removed from Git, so use it with care.

What you gain:

* The history shows who changed what, and why
* To undo a release, revert the commit
* A lost cluster can be rebuilt from the repository
* Your CI system no longer needs the keys to production

Keep application code and deployment files in separate repositories, so a new image version does not trigger a new build. Never put plain passwords in Git, not even in a private repository.

? In GitOps, what describes the desired state?
+ A Git repository
- A wiki page
- The newest engineer
! Software makes the cluster match it.
? How do you undo a bad release?
+ Revert the commit
- Log in and edit the pods
- Delete the cluster
! The tool then applies the earlier version.
? What does `selfHeal` do?
+ Reverses changes made directly in the cluster
- Repairs broken hardware
- Restarts Git
! The repository stays the source of truth.

# Platform Engineering
In a small company, developers set up their own servers. With 20 teams, that means 20 ways to do it and a lot of waiting. **Platform engineering** builds an internal product that makes the good way the easy way.

A developer might run one command or fill in one form and get:

* A repository with tests and a pipeline
* A database and a web address
* Logs, dashboards and alerts
* Safe security settings from the start

These ready-made routes are called **golden paths**. Teams may leave them, but then they look after the extra work themselves.

Tools include Backstage for a portal and catalogue of services, Terraform or Crossplane for infrastructure, and Argo CD for releases. The tools matter less than the approach: treat developers as customers. Watch them work, fix the thing that wastes most time, and measure.

Useful measures come from **DORA** research: how often you deploy, how long a change takes to reach users, how often a change fails and how quickly you recover.

A common mistake is building a big portal that nobody asked for. Begin with one good template that three teams really use.

? What is a golden path?
+ A supported, ready-made way to do a common task
- An expensive server
- A secret network
! It makes the good way the easy way.
? Who are a platform team's customers?
+ The company's own developers
- Shoppers
- Cloud providers
! Listen to them as you would to any customer.
? What is a good first step?
+ One template that a few teams really use
- A huge portal
- Banning all other tools
! Prove it helps before you build more.

# OpenTelemetry
Every monitoring product used to need its own code in your app. **OpenTelemetry** is an open standard for producing traces, metrics and logs once and sending them to any tool that supports it.

* A **trace** follows one request through your services. Each step is a **span**, with a start, an end and details
* A **metric** is a number over time, such as requests per second
* A **log** is a message, which can carry the trace's id

Many libraries are covered automatically. In Python:

```bash
pip install opentelemetry-distro opentelemetry-exporter-otlp
opentelemetry-bootstrap -a install
OTEL_SERVICE_NAME=orders opentelemetry-instrument python app.py
```

Then add spans where your own logic matters:

```python
from opentelemetry import trace
tracer = trace.get_tracer("orders")

with tracer.start_as_current_span("check_stock") as span:
    span.set_attribute("items", len(items))
```

Data usually goes to a **Collector**, a small service that can filter, remove private values and forward to Grafana, Jaeger, Datadog or others. To change product, you change the Collector, not your code.

Keep every trace with an error and a small share of the rest. Storing everything is expensive.

? What is the main gain of OpenTelemetry?
+ Add it once and send the data to any supporting tool
- It makes servers faster
- It replaces testing
! You are not tied to one vendor.
? What is a span?
+ One timed step inside a trace
- The width of a chart
- A full day of logs
! Spans together show where the time went.
? What does the Collector do?
+ Receives, filters and forwards the data
- Collects payments
- Writes your code
! It is a good place to remove private values.

# Secrets Management
A **secret** is anything that gives access: a password, an API key, a certificate. Leaked keys are found by automated scanners within minutes and used to run up bills or steal data.

Better places for them, from simple to strong:

* Environment variables set by your host, never in Git
* A secrets manager such as AWS Secrets Manager, Google Secret Manager or HashiCorp Vault, which controls access and records each use
* **No stored secret at all**

The last is the goal. GitHub Actions, for example, can prove who it is to your cloud and get access for a few minutes:

```yaml
permissions:
  id-token: write
  contents: read
steps:
  - uses: aws-actions/configure-aws-credentials@v5
    with:
      role-to-assume: arn:aws:iam::123456789012:role/deploy
      aws-region: eu-west-1
```

There is no key to steal. This is called **OIDC federation**.

If a secret leaks, **replace it first**. Deleting the commit is not enough, because copies exist. Then check the logs for how it was used.

Turn on secret scanning in your repository, and give each service its own key so that you can change one without breaking the rest.

? A key was pushed to a public repository. What comes first?
+ Replace the key
- Delete the commit and relax
- Rename the repository
! Assume it has already been copied.
? What does OIDC federation avoid?
+ Storing a long-lived cloud key in CI
- Using Git
- Writing tests
! Access is granted for minutes, on proof of identity.
? Why give each service its own key?
+ You can change or remove one without breaking others
- It looks tidy
- Keys are lonely
! It also limits what a thief can reach.

# Securing the Build Pipeline
Your app is mostly other people's code: packages, base images, build tools. Attackers know this, and aim at the **supply chain** rather than at you.

What to do, roughly in order:

* **Lock versions.** Commit the lock file and install from it with `npm ci`
* **Wait a few days** before taking brand new releases, except urgent security fixes. Many bad packages are found quickly
* **Pin actions to a commit**, not a tag. A tag can be moved to different code
* **Scan** packages and images with a tool such as Trivy, and fix what is serious and reachable
* **Start from small images.** Less software, fewer holes

```yaml
- uses: actions/checkout@<full-commit-sha>  # v5
```

```bash
trivy image --severity HIGH,CRITICAL shop:1.4.2
```

An **SBOM** is a list of everything inside a release. When the next big hole is announced, it answers "are we affected?" in minutes.

**Signing** an image, for example with Sigstore's `cosign`, proves that your pipeline built it. The cluster can then refuse anything unsigned. The **SLSA** framework describes levels to work towards.

? Why pin an action to a commit instead of a tag?
+ A tag can be moved to different code
- Commits are shorter
- Tags cost money
! A commit's id always means the same code.
? What is an SBOM?
+ A list of the components in a release
- A kind of server
- A payment form
! It tells you quickly whether a new hole affects you.
? What does signing an image prove?
+ Your pipeline built it and it was not changed
- It has no bugs
- It is small
! It proves origin, not quality.
