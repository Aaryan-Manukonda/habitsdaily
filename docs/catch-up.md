# Catch-up: Weeks 1 to 4

To continue in a new conversation, paste: "Read docs/catch-up.md and continue."

## About me and my app

- App idea: a daily health tracker that counts how much water I drink each day and reminds me which medicines I have to take. (No doses, no medical advice, fake data only.)
- App name: HabitsDaily (repository name: habitsdaily)
- Brief: approved, saved in docs/brief.md
- GitHub username: Aaryan-Manukonda
- Computer: Windows
- Installed: Git 2.56.0, Node.js 26.13.0, npm 11.20.0
- Git commit name: Aaryan Manukonda; commit email: GitHub noreply address (set in Step 3)

## Links

- Repository: https://github.com/Aaryan-Manukonda/habitsdaily
- Project folder on my computer: Documents\Git Repos\habitsdaily
- Issues: https://github.com/Aaryan-Manukonda/habitsdaily/issues (#2 to #6)
- Pull requests: #1 landing page https://github.com/Aaryan-Manukonda/habitsdaily/pull/1 (into dev);
  #7 water screen https://github.com/Aaryan-Manukonda/habitsdaily/pull/7 (into main by mistake, see Step 15)
- Tip: before "Create pull request", always check the base box says dev.
- Dev address: _later (Week 4)_
- Test address: _later (Week 4)_
- Production address: _later (Week 4)_

## Checklist

### Week 1: Setup and my idea
- [x] 1. Check Git and Node.js are installed
- [x] 2. Write the product brief (5 questions first)

### Week 2: Git, GitHub and my project
- [x] 3. Set up Git name and GitHub noreply email
- [x] 4. Create the repository on GitHub and clone it in VS Code (move this file there)
- [x] 5. Scaffold the app (React, Vite, TypeScript, Tailwind, Router, ESLint, Prettier, Vitest)
  - Note: we use TypeScript 6.0 (not 7) because typescript-eslint does not support 7 yet. All checks passed.
- [x] 6. Start the app and open http://localhost:5173
  - Note: Windows blocked npm in PowerShell at first. Fixed by setting the execution policy to RemoteSigned for my user only.
- [x] 7. Create CLAUDE.md
- [x] 8. Create .claude/settings.json, docs/brief.md, pull request template, check .gitignore
- [x] 9. Commit the setup on main and push (commit 2780125)
- [x] 10. Create the dev and test branches
- [x] 11. Landing page on feature/landing-page, pull request into dev
  - [x] Landing page built and checked in the browser (clearer blue background)
  - [x] Branch committed and published
  - [x] Pull request #1 opened (base: dev), buddy looked, merged; switched to dev and pulled
- [x] 12. One GitHub Issue per main feature
  - #2 Water counter, #3 Custom water goal, #4 My medicines list, #5 Tick off medicines, #6 Today summary

### Week 3: Specs, my AI team and my screens
- [ ] 13. AI team agents on feature/ai-team, then start a new conversation
  - SKIPPED FOR NOW (my choice). Come back to it: needs Week3_Demo_Agents_Prompt.txt. Steps 14 and 15 need these agents.
- [x] 14. User stories and acceptance criteria for each Issue
  - Written by Claude in chat (no product-manager agent yet, Step 13 skipped) and posted as comments on Issues #2 to #6
- [ ] 15. Build each main screen (one feature branch each)
  - Screens: Water (/app/water, #2 + #3), Medicines (/app/medicines, #4 + #5), Today summary (/app, #6)
  - No qa-tester agent yet (Step 13 skipped): Claude writes the edge-case tests
  - [x] Water screen: built, 36 tests pass, checked in browser and phone size
  - [ ] Water screen into dev. PR #7 was merged into MAIN by mistake (base was main). Fix in progress:
        branch feature/sync-water-screen (made from main) is pushed. NEXT: open
        https://github.com/Aaryan-Manukonda/habitsdaily/compare/dev...feature/sync-water-screen?expand=1
        check "base: dev", title "chore: bring water screen into dev", create, merge, delete branch.
        Then: switch to dev, pull, check dev and main match.
        (Note for Claude: this file has uncommitted edits on feature/sync-water-screen; carry them
        safely to dev, e.g. git stash, switch, pull, git stash pop, and commit them on the next feature branch.)
  - [x] Medicines screen (/app/medicines, #4 + #5) and Today summary (/app, #6): built together on
        feature/medicines-and-today (made from feature/sync-water-screen, so it also contains the Water screen).
        74 tests pass. Built the night before my presentation. Checked in the browser.
        Changes I asked for: page links look like buttons; examples are Vitamin D, Iron supplements, Vitamin B12.
  - [ ] Checked in browser and phone size; pull request feature/medicines-and-today into dev (this one PR also
        brings the Water screen into dev, so the sync-water-screen PR is no longer needed: close it or skip it)
- [ ] 16. About page

### Week 4: Put my app on the internet
- [ ] 17. Netlify project (manual deploy), Project ID, access token into GitHub secrets
- [ ] 18. GitHub secrets, environments and variables
- [ ] 19. Pipeline on feature/pipeline, check dev address and /api/health
- [ ] 20. Release: dev into test, then test into main
- [ ] 21. Branch ruleset "protect-main-test-dev"
- [ ] 22. Status badge and "How we ship" in README.md
