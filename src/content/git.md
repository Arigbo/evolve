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

## Practising without risk

Make a folder that you can break as often as you like:

```bash
mkdir practice && cd practice
git init -b main
echo "Buy rice" > list.txt
git add list.txt
git commit -m "Start the shopping list"

echo "Buy beans" >> list.txt
git diff                     # the line you added has a +
git add list.txt
git diff                     # empty: the change is staged now
git diff --staged            # here it is
git commit -m "Add beans"
git log --oneline
```

The step in the middle confuses most beginners. `git diff` shows only what is **not** staged. After `git add`, you need `--staged` to see what the next commit will contain.

## Undoing, from mild to strong

* Unstage a file and keep the edits: `git restore --staged list.txt`
* Throw away edits that are not staged: `git restore list.txt`. These cannot be recovered.
* Fix the last message, before pushing: `git commit --amend -m "Better message"`
* Undo an old commit that others already have: `git revert <commit>`
* Find something you thought was lost: `git reflog`

If you are unsure, copy the folder first. It is not elegant, but it lets you experiment calmly.

## Try it

Follow the commands above, then add three more commits. Edit a file and throw the edit away. Commit something wrong and undo it with `git revert`. Look at the history: is the mistake still visible? Why is that a good thing when you work with other people?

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

## Seeing what a branch really is

A branch is only a name that points to a commit. Making one costs nothing, so make many.

```bash
git switch -c try-blue
echo "colour: blue" > theme.txt
git add theme.txt && git commit -m "Try a blue theme"
git switch main
ls                                    # theme.txt has gone
git log --oneline --graph --all       # and here is where it lives
```

The file has not been deleted. Git changed your folder to match `main`. Switch back and it returns.

## Merge, rebase or squash?

Imagine a branch with six commits: "start", "fix", "oops", "fix again", "tests", "done".

* **Merge** keeps all six and adds a merge commit. The history is complete, and rather noisy.
* **Squash** turns them into one commit, "Add blue theme". The history of `main` is easy to read and easy to undo.
* **Rebase** keeps the six and places them after the newest `main`, in a straight line.

Many teams squash small branches. Whichever you choose, one rule holds: do not rewrite commits that somebody else has already pulled.

If you started work on `main` by mistake and have not committed, simply run `git switch -c new-name`. Your edits come with you.

## Try it

Create two branches from the same commit and change a different file in each. Merge both into `main` and draw the history with `git log --graph --oneline --all`. Was either a fast-forward? Then create a branch, commit, delete it with `git branch -D`, and bring it back using `git reflog`.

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

## Two reviews of the same code

```js
function average(marks) {
  let sum = 0;
  for (const m of marks) sum += m;
  return sum / marks.length;
}
```

First review: "Looks good 👍". Second review:

What should we show for a pupil with no marks? `marks.length` is 0, so this returns `NaN`, and the page would say "NaN%". Could we return `null` and show "No marks yet"? *(please fix)*

Small idea: `marks.reduce((a, b) => a + b, 0)` would be shorter. *(optional)*

The second found a real fault, explained how a user would meet it, suggested a way out and said which comment matters. It took three minutes.

## Asking for the review you need

"Please review" gives people no direction. Try this instead: "I am unsure about the case with no marks. The rest is moving code, with no changes in behaviour." The reviewer will spend their time in the right place.

If you disagree with a comment, say why and ask. If the discussion passes four or five messages, talk for five minutes and then write the conclusion in the pull request, so that others can find it later.

## Try it

Open a pull request in a project of your own, with a description that says what, why and how to test it. Wait a day and review it as a stranger. Write one comment about behaviour, one about a missing case and one that praises something. Then exchange reviews with a friend. Which of their comments would you never have noticed yourself?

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

## Working through one calmly

You merge and see `CONFLICT (content): Merge conflict in prices.js`. Before editing, find out who wanted what:

```bash
git status                       # which files?
git log --merge --oneline        # the commits that disagree
git diff                         # both sides together
```

```
<<<<<<< HEAD
const delivery = city === "Lagos" ? 1500 : 2500;
=======
const delivery = total > 20000 ? 0 : 1500;
>>>>>>> free-delivery
```

One side added a price by city, and the other added free delivery above ₦20,000. Both are wanted, so neither side can be chosen alone:

```js
const delivery = total > 20000 ? 0 : city === "Lagos" ? 1500 : 2500;
```

Then ask, "Was free delivery meant for other cities as well?" Only a person knows. Check for markers you forgot with `git diff --check` before you commit.

## Making the next one smaller

Conflicts grow with time and size. Merge `main` into your branch every day. Agree on a formatter that everyone uses, because half of all conflicts are only about spaces. If two people must change the same file, tell each other. And make large renames in a pull request of their own, quickly.

## Try it

With a friend, or with two copies of the same repository, change the same line in two branches in ways that are **both** useful. Merge and combine them. Repeat it with `package-lock.json`, by installing a different package on each side, and rebuild the file instead of editing it. Which conflict was easier, and why?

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

## Checking before the first commit

```bash
git init -b main
curl -sL https://raw.githubusercontent.com/github/gitignore/main/Node.gitignore -o .gitignore
git add --dry-run .             # what WOULD be added?
du -ah --exclude=.git . | sort -h | tail -5   # any giants?
```

Read the list from the dry run. If it shows thousands of files, a folder such as `node_modules` is not ignored. If it shows `.env`, stop and add it. This takes twenty seconds and prevents the two most common first-day accidents.

## Patterns that surprise people

```
logs/          any folder called logs, at any depth
/logs/         only the one beside this .gitignore
*.env          also hides production.env, but not .env.local
.env*          hides .env, .env.local AND .env.example
!.env.example  ...unless this line comes after it
```

Order matters: a later line can undo an earlier one. But you cannot rescue a file from inside an **ignored folder**. If `config/` is ignored, `!config/example.json` does nothing. Write `config/*` instead.

Rules for your own editor or computer, such as `.DS_Store`, can go into a personal file for all projects: `git config --global core.excludesFile ~/.gitignore_global`.

## Try it

Create a folder with a `.env`, a `.env.example`, a `logs/` folder and a file inside `config/`. Write a `.gitignore` that hides everything except the two examples. Test each with `git check-ignore -v`. Then commit a file, ignore it afterwards, and change it. Does Git still notice the change? Use what you learned in this lesson to fix it.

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
