module.exports = {
  title: 'Git & Version Control',
  skill: 'Git',
  estimatedHours: 6,
  description: 'Track changes and work in a team: commits, branches, merging, conflicts, remotes, pull requests and undoing mistakes safely.',
  objectives: [
    'Explain what version control is and how Git stores history',
    'Use the working directory, staging area and repository',
    'Create, merge and delete branches',
    'Resolve merge conflicts',
    'Collaborate through GitHub with push, pull and pull requests',
    'Undo changes safely'
  ],
  practiceTask: 'Create a repository for a small project, add a .gitignore, make at least five meaningful commits, work on a feature branch, create and resolve a deliberate merge conflict, then push to GitHub and open a pull request.',
  referenceUrl: 'https://git-scm.com/book/en/v2',
  content: [
    {
      heading: 'Why version control',
      body: `Version control records every change made to a project so that you can see what changed, who changed it and why, and go back to any earlier state. It lets several people work on the same code without overwriting each other, makes experiments safe through branches, and acts as a backup.

Git is a distributed version control system: every clone contains the full history, so most operations work offline. Git is the tool; GitHub, GitLab and Bitbucket are websites that host Git repositories and add collaboration features. After installing Git, tell it who you are, because the name and email are stored in every commit.`,
      code: `git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git --version`
    },
    {
      heading: 'The three areas and the basic workflow',
      body: `Git has three areas. The working directory holds the files you edit. The staging area (index) holds the changes you have chosen to include in the next commit. The repository (the .git folder) holds the permanent history of commits.

The everyday cycle is: edit files, git add to stage them, git commit to save a snapshot with a message. git status shows what is modified, staged or untracked. git diff shows unstaged changes (add --staged for staged ones) and git log --oneline lists the history. Write commit messages that say what and why in the present tense ("Add login validation"), and keep each commit focused on one logical change.`,
      code: `git init
git status
git add index.html style.css
git commit -m "Add landing page layout"

git add .                      # stage everything
git commit -m "Style the navbar"
git log --oneline`
    },
    {
      heading: '.gitignore and what not to track',
      body: `Some files should never be in a repository: dependencies (node_modules), build output (dist), editor settings, and above all secrets such as .env files with passwords and API keys. List patterns for them in a file named .gitignore at the project root.

.gitignore only affects files that are not yet tracked. If you already committed a file by mistake, remove it from tracking with git rm --cached and commit; if it contained a secret, you must also change that secret because it is still in the history.`,
      code: `# .gitignore
node_modules/
dist/
.env
*.log

git rm --cached .env
git commit -m "Stop tracking .env"`
    },
    {
      heading: 'Branching and merging',
      body: `A branch is a lightweight movable pointer to a commit, so creating one is instant. HEAD points to the branch you are currently on. Branches let you build a feature or fix a bug without touching the stable main branch. A common workflow is the feature branch: create a branch, commit your work, then merge it back into main.

Create and switch with git switch -c name (or git checkout -b name). To merge, switch to the branch that should receive the changes and run git merge other-branch. If main has not moved since you branched, Git simply moves the pointer forward (a fast-forward merge); otherwise it creates a merge commit with two parents. Delete finished branches with git branch -d.`,
      code: `git switch -c feature/login
# ...edit and commit...
git switch main
git merge feature/login
git branch -d feature/login
git branch            # list branches`
    },
    {
      heading: 'Merge conflicts',
      body: `A conflict happens when two branches change the same lines of the same file, or one deletes a file the other edits. Git cannot decide which change is right, so it stops the merge and marks the file. Inside the file you will see conflict markers: the lines after <<<<<<< are your current branch, the lines after ======= are the incoming branch, and >>>>>>> ends the block.

To resolve it, edit the file to keep the correct result and delete the markers, run git add on the file, then git commit to finish the merge. If you want to cancel, run git merge --abort. Conflicts are easier to avoid than to fix: keep branches small and short-lived, and pull the latest main often.`,
      code: `<<<<<<< HEAD
<h1>Welcome to SkillExchange</h1>
=======
<h1>Welcome, student</h1>
>>>>>>> feature/heading

git add index.html
git commit`
    },
    {
      heading: 'Remotes and GitHub',
      body: `A remote is a copy of the repository hosted elsewhere, usually named origin. git clone downloads a repository together with its history and sets origin automatically. For a project you started locally, create an empty repository on GitHub and connect it with git remote add origin followed by the URL.

git push uploads your commits (the first time, use -u to link your local branch to the remote one). git fetch downloads new commits without changing your files, while git pull is fetch followed by a merge into your current branch. Authenticate over HTTPS with a personal access token or over SSH with a key pair. A fork is your own copy of someone else's repository on GitHub.`,
      code: `git clone https://github.com/user/project.git

git remote add origin https://github.com/user/project.git
git push -u origin main

git fetch
git pull`
    },
    {
      heading: 'Pull requests and team workflow',
      body: `A pull request (PR) asks the team to review your branch before it is merged into main. The usual flow is: update main, create a feature branch, commit and push it, open a PR on GitHub, let teammates review and comment, fix what they ask, then merge. Reviews catch bugs and spread knowledge, and many teams protect main so nothing is merged without an approved PR and passing tests.

Keep your branch up to date by merging or rebasing main into it. Use issues to track tasks and bugs, and link a PR to an issue so it closes automatically when merged.`,
      code: `git switch main
git pull
git switch -c fix/profile-bug
# ...commit changes...
git push -u origin fix/profile-bug
# open the pull request on GitHub`
    },
    {
      heading: 'Undoing mistakes safely',
      body: `Git offers several ways to undo work, and choosing the right one matters. git restore file discards uncommitted changes in a file; git restore --staged file unstages it. git commit --amend fixes the last commit message or adds a forgotten file, but only before you have pushed. git revert creates a new commit that reverses an earlier one, which is the safe choice for commits that are already shared. git reset moves the branch pointer back: --soft keeps changes staged, the default --mixed keeps them unstaged, and --hard throws the changes away. git stash temporarily shelves uncommitted work so you can switch branches.

git reflog records where HEAD has been and often lets you recover a commit you thought was lost. Never rewrite history that others have already pulled; avoid force-pushing to shared branches.`,
      code: `git restore notes.txt
git restore --staged notes.txt
git commit --amend -m "Better message"
git revert a1b2c3d
git stash
git stash pop
git reflog`
    }
  ],
  quiz: [
    { question: 'What does it mean that Git is a distributed version control system?', options: ['Every clone contains the full project history', 'It can only be used on the internet', 'Only one person can edit the repository', 'It stores files on several servers automatically'], correctIndex: 0 },
    { question: 'What is the difference between Git and GitHub?', options: ['They are the same product', 'GitHub is the command line tool, Git is a website', 'Git only works with GitHub', 'Git is the version control tool, GitHub is a hosting service for Git repositories'], correctIndex: 3 },
    { question: 'Which area holds the changes you have selected for the next commit?', options: ['Working directory', 'Staging area', 'Remote', 'Stash'], correctIndex: 1 },
    { question: 'Which command saves the staged changes as a snapshot in history?', options: ['git push', 'git add', 'git commit', 'git status'], correctIndex: 2 },
    { question: 'You accidentally committed a .env file with passwords. What should you do?', options: ['Stop tracking it with git rm --cached, add it to .gitignore and change the exposed secrets', 'Nothing, it is a private repository so it is safe', 'Rename the file', 'Delete the .git folder'], correctIndex: 0 },
    { question: 'What is a branch in Git?', options: ['A full copy of the repository on disk', 'A lightweight movable pointer to a commit', 'A backup of the remote server', 'A type of merge conflict'], correctIndex: 1 },
    { question: 'Which command creates a new branch and switches to it?', options: ['git branch -d feature/login', 'git switch -c feature/login', 'git merge feature/login', 'git clone feature/login'], correctIndex: 1 },
    { question: 'To merge feature/login into main, which should you do?', options: ['Switch to feature/login and run git merge main', 'Run git push main feature/login', 'Delete main first', 'Switch to main and run git merge feature/login'], correctIndex: 3 },
    { question: 'What do the markers <<<<<<<, ======= and >>>>>>> in a file indicate?', options: ['A syntax error in the code', 'A successful merge', 'A merge conflict that must be resolved manually', 'A file that is ignored by Git'], correctIndex: 2 },
    { question: 'What is the difference between git fetch and git pull?', options: ['They are identical', 'pull only works offline', 'fetch downloads new commits without merging, pull fetches and then merges', 'fetch deletes remote branches'], correctIndex: 2 },
    { question: 'Which command is the safest way to undo a commit that has already been pushed and shared?', options: ['git revert', 'git reset --hard', 'git push --force after deleting the commit', 'git stash'], correctIndex: 0 },
    { question: 'What is the main purpose of a pull request?', options: ['To download changes from the server', 'To delete a branch', 'To create a repository', 'To request a review before a branch is merged into main'], correctIndex: 3 }
  ],
  passMarkPercent: 60
};
