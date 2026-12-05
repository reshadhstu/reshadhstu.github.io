Version control is an indispensable tool for modern software development, and Unity projects are no exception. Git, a popular version control system, allows developers to collaborate efficiently, track changes, and manage project versions effectively. In this post we explore the Git commands that streamline Unity development and keep your team’s workflow smooth.

Before diving into Git commands, make sure Git is installed on your system — download it from git-scm.com. You can also use Sourcetree, a GUI-based Git client, but here we will use Git SCM with Unity.

## Open a Git Bash terminal

### Windows

1. Open the Start menu and search for “Git Bash”, then click it.
2. Or open the folder you want, right-click on empty space and choose “Git Bash Here”.

### macOS

1. Open Finder and navigate to the folder.
2. Right-click (or Control-click) the folder.
3. Choose Services → New Terminal at Folder.

The terminal opens in the selected directory and you can start running Git commands there.

## Initialize the repository

Open your Unity project folder in a terminal and initialize a new repository:

```
git init
```

This creates a hidden .git directory where Git stores all version-control data.

## Add a .gitignore for Unity

To avoid cluttering the repository with generated files, create a .gitignore. Files and folders listed there are not tracked:

```
echo "Library/" >> .gitignore
echo "Temp/" >> .gitignore
echo "obj/" >> .gitignore
echo "*.csproj" >> .gitignore
echo "*.unityproj" >> .gitignore
echo "*.sln" >> .gitignore
```

For documentation, add a README.md:

```
echo "# Your Unity Project README" >> README.md
echo "This repository contains my awesome Unity project." >> README.md
```

## Stage and commit

Add files to the staging area — one file, or everything:

```
git add <filename>
git add .
```

Then commit with a descriptive message:

```
git commit -m "Initial Commit!"
```

## Connect a remote repository

Create a new repository on GitHub, GitLab or Bitbucket. New repositories often still use “master” as the default branch; the community convention is now “main”:

```
git branch -M main
git remote add origin <remote_repository_url>
git push -u origin main
```

You can also create the remote first and clone it locally with git clone <remote_repository_url>. That’s it — your Unity project is now under version control.

## Cheat sheet

### Getting & creating projects

| Command | Description |
|---|---|
| `git init` | Initialize a local Git repository |
| `git clone <url>` | Create a local copy of a remote repository |

### Basic snapshotting

| Command | Description |
|---|---|
| `git status` | Check status |
| `git add <file>` | Add a file to the staging area |
| `git add -A` | Add all new and changed files |
| `git commit -m "message"` | Commit changes |
| `git rm -r <file>` | Remove a file (or folder) |

### Branching & merging

| Command | Description |
|---|---|
| `git branch` | List branches (* = current) |
| `git branch -a` | List local and remote branches |
| `git branch <name>` | Create a new branch |
| `git branch -d <name>` | Delete a branch |
| `git push origin --delete <name>` | Delete a remote branch |
| `git checkout -b <name>` | Create a branch and switch to it |
| `git checkout -b <name> origin/<name>` | Clone a remote branch and switch to it |
| `git branch -m <old> <new>` | Rename a local branch |
| `git checkout <name>` | Switch to a branch |
| `git checkout -` | Switch to the last branch |
| `git checkout -- <file>` | Discard changes to a file |
| `git merge <name>` | Merge a branch into the active branch |
| `git stash` | Stash changes in a dirty working directory |
| `git stash clear` | Remove all stashed entries |

### Sharing & updating

| Command | Description |
|---|---|
| `git push origin <name>` | Push a branch |
| `git push -u origin <name>` | Push and remember the branch |
| `git push` | Push to the remembered branch |
| `git pull` | Update to the newest commit |
| `git pull origin <name>` | Pull changes from a branch |
| `git remote add origin <url>` | Add a remote repository |
| `git remote set-url origin <url>` | Change the remote URL |

### Inspection & comparison

| Command | Description |
|---|---|
| `git log` | View changes |
| `git log --summary` | View changes (detailed) |
| `git log --oneline` | View changes (briefly) |
| `git diff <source> <target>` | Preview changes before merging |

I can’t cover every Git command here, but these are the ones you’ll use daily. Happy coding! (Cheat sheet inspired by Joshnh’s git-commands repo.)
