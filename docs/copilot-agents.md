# GitHub Copilot agents for NEXUS Studio

NEXUS includes repository instructions and two specialized Copilot agent profiles.

## Available agents

- **NEXUS Issue Fixer** (`.github/agents/nexus-issue-fixer.agent.md`): investigates a bug report, implements a focused fix, adds regression coverage, runs checks, and prepares a pull request.
- **NEXUS Pull Request Reviewer** (`.github/agents/nexus-pr-reviewer.agent.md`): reviews diffs for correctness, CI regressions, security boundaries, package compatibility, and missing tests.

The repository-wide `.github/copilot-instructions.md` explains project structure, reliable build commands, known environment limitations, and contribution expectations. GitHub Copilot can use these instructions for supported agent and code-review workflows.

## Assign an issue to Copilot

1. Open an issue in the NEXUS Studio repository.
2. In the issue sidebar, open **Assignees**.
3. Select **Copilot** if it is available for your GitHub account and repository.
4. In the assignment dialog, choose **NEXUS Issue Fixer** when the custom-agent selector is available.
5. Add any extra reproduction details, then assign it.

Copilot will work on the issue and create a pull request for review. Review the changes and CI results before merging.

## Ask Copilot to address a pull request

On an open pull request, add a focused comment that mentions `@copilot`, describes the requested correction, and states how it should be tested. For example:

```text
@copilot Please investigate the failing TypeScript build, fix the root cause,
add a regression check, and update the pull request. Do not merge it.
```

Copilot can continue work on the pull request when the feature is available to the repository.

## Start a task without an issue

Open the GitHub Copilot Agents page, select this repository and the `main` branch, choose **NEXUS Issue Fixer** or **NEXUS Pull Request Reviewer**, and describe the task. Ask for a pull request when you want a proposed code change.

## Important limits

- These files configure and guide Copilot; they do not activate a Copilot subscription or change account-level repository permissions.
- Copilot agent availability depends on GitHub account, plan, repository settings, and feature availability.
- Copilot-generated pull requests are proposals. A human must inspect the diff, test results, and security impact before merging.
- Do not assign vague, destructive, or security-sensitive tasks without a precise scope and human review.

See the official [GitHub Copilot agent guide](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/kick-off-a-task) and [repository custom instructions guide](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions).
