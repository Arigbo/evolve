# Git Basics (add, commit, push)
**Git** saves snapshots of a project, so you can see what changed, go back, and work with others without sending files around. **GitHub** and **GitLab** host the shared copy, called the **remote**.

A change moves through three places: your **working folder**, the **staging area** and the **repository**.

```bash
git clone https://github.com/you/project.git
cd project
# ...edit some files...
git status                      # what changed?
git diff                        # show me the lines
git add README.md               # choose what to save
git commit -m "Explain how to run the project"
git push                        # send it to the remote
```

Staging lets you split messy work into tidy commits. Avoid `git add .` without looking at `git status` first; it is how passwords and huge files get committed.

Commit each complete small step, with a message that says what it does: "Fix crash when the list is empty", not "update".

Run `git pull` before you start, to get what others have done. `git log --oneline` shows the history, and `git restore file` throws away changes you have not staged.

? What does git commit do?
+ Saves the staged changes as a snapshot
- Sends files to GitHub
- Deletes old versions
! git push is what sends commits to the remote.
? Why run git status before git add?
+ To see exactly what you are about to include
- To upload faster
- To create a branch
! It catches secrets and unwanted files.
? How do you get your teammates' latest work?
+ git pull
- git init
- git add
! It fetches and merges changes from the remote.

# Branching & Merging
A **branch** is an independent line of work. The main one, usually `main`, should always work; you build new things on others.

```bash
git switch -c dark-mode       # create a branch and move to it
# ...edit, add, commit...
git switch main               # go back
git pull
git merge dark-mode           # bring the work in
git branch -d dark-mode       # tidy up
```

If `main` has not moved, Git simply slides it forward: a **fast-forward**. If both have new commits, Git creates a **merge commit** joining the two.

**Rebase** is another way: `git rebase main` replays your commits on top of the latest `main`, for a straight history. It rewrites commits, so use it only on branches nobody else has.

Good habits: name branches by purpose (`fix-login-crash`), keep each to one subject, and finish within a day or two. Merge `main` into a longer branch often, so differences stay small.

Release styles vary. Many teams use short branches off `main` and release from it. Follow whatever your team does.

? What does git switch -c dark-mode do?
+ Creates a branch and moves to it
- Deletes a branch
- Merges a branch
! The -c option means create.
? When is rebasing unsafe?
+ When others are using the same branch
- When working alone
- When you have one commit
! It rewrites history that others already have.
? Why should main always work?
+ Everyone starts from it and it may be released at any time
- Git requires it
- It cannot be changed
! A broken main blocks the whole team.

# Pull Requests & Code Review
A **pull request (PR)** proposes merging your branch. GitLab calls it a merge request. It gives automatic checks and teammates a chance to look before the change joins `main`.

As the **author**:

* Keep it small. Reviewers find more in 200 lines than in 2,000.
* Say what changed, **why**, and how to test it. Add screenshots for anything visible.
* Read your own changes first.
* Make sure the checks pass before asking.

As the **reviewer**:

* Understand the goal first.
* Look for wrong behaviour, missing cases, security and missing tests. Let tools handle formatting.
* Ask and explain: "What happens if the list is empty?"
* Say which comments must be fixed and which are optional.
* Notice good work too.

Review the code, never the person. As an author, remember that a comment is about making the result better.

Answer reviews within a day if you can; waiting is what slows teams most. Repositories can require an approval and passing checks before merging, called **branch protection**.

? What makes a pull request easy to review?
+ It is small and explains why
- It contains a month of work
- It has no description
! Small, clear changes get better reviews.
? What should reviewers leave to tools?
+ Formatting
- Security
- Missing cases
! People's attention is better spent on behaviour.
? Which comment is most helpful?
+ What happens here if the list is empty?
- This is bad
- Rewrite it
! It points at a specific case and invites discussion.

# Resolving Merge Conflicts
When two branches change the same lines, Git cannot know which is right. It stops and asks you. This is a **conflict**.

```
<<<<<<< HEAD
timeout: 30
=======
timeout: 60
>>>>>>> slow-network-fix
```

The upper part is from your current branch and the lower from the one being merged.

* `git status` lists the files with conflicts.
* In each, work out what **both** people wanted.
* Edit to the correct final version and delete the three marker lines.
* Run the project and its tests.
* `git add` the files, then `git commit`.

Changed your mind? `git merge --abort` returns you to where you began.

Editors such as VS Code show the two sides with buttons, but the choice still needs thought. If you did not write the other side, ask the person who did. Never remove their change just to make the message go away.

Do not fix **lock files** by hand. Take one side, then run the package manager again to rebuild it.

Small branches and frequent merging prevent most conflicts.

? What causes a merge conflict?
+ Two branches changed the same lines
- The internet is slow
- Too many files
! Git needs a person to choose the right result.
? What must be removed after choosing the final text?
+ The <<<<<<<, ======= and >>>>>>> lines
- All comments
- The branch name
! Left in place, they break the file.
? How should you fix a conflict in a lock file?
+ Take one side and run the package manager again
- Edit every line by hand
- Delete the repository
! The tool rebuilds it correctly.

# Using .gitignore
A `.gitignore` file lists what Git should leave alone.

```
# things that can be rebuilt
node_modules/
build/
dist/
.terraform/

# secrets
.env
*.keystore
*.tfstate

# personal files
.DS_Store
.idea/

# but keep this one
!.env.example
```

A `/` at the end means a folder, `*` matches any name, `#` starts a comment, and `!` makes an exception.

Three groups belong here: files you can **recreate**, **secrets**, and **personal** settings. Lock files such as `package-lock.json` and `.terraform.lock.hcl` should be committed.

It has no effect on files Git already tracks. To stop tracking one:

```bash
git rm --cached .env
git commit -m "Stop tracking .env"
```

It is still in the history. If it held a password or key, treat it as stolen: cancel it and create a new one.

Add the file before your first commit. GitHub has ready-made templates for each language, and `git check-ignore -v name` shows which rule is hiding a file.

? A secret file was committed last week. Does adding it to .gitignore fix that?
+ No, it is still tracked and in the history
- Yes, completely
- Yes, after one day
! Stop tracking it and replace the secret.
? Which file should be committed?
+ package-lock.json
- node_modules/
- .env
! It keeps installs the same for everyone.
? What does the ! in !.env.example do?
+ Makes an exception so the file is tracked
- Deletes the file
- Marks it as urgent
! It overrides an earlier rule.
