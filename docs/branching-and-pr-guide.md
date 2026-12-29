\# Git Branching and Pull Request Guide



\## 1. Create a Feature Branch

Create a separate branch for every new feature or task.



Example:

git switch -c feature/new-feature



\## 2. Make Changes

Edit the required project files in the feature branch.



\## 3. Stage and Commit Changes

git add .

git commit -m "Describe your changes"



\## 4. Push the Feature Branch

git push -u origin feature/new-feature



\## 5. Create a Pull Request

Open GitHub and create a pull request from the feature branch into main.



Provide a clear title and description explaining the changes.



\## 6. Review and Merge

Review the changes, address any feedback, and merge the pull request after approval.



\## 7. Update the Local Main Branch

After merging, switch to main and pull the latest changes.



git switch main

git pull origin main

