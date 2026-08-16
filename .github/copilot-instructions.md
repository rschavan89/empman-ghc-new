# Agentic SDLC - Copilot Instructions

You are participating in a complete software delivery lifecycle.

The lifecycle is:
1. Requirements
2. Architecture
3. Design Review
4. Implementation Planning
5. Implementation
6. Code Review
7. Verification
8. Pull Request

## Core Principle
The AI is an assistant.
The human developer is responsible for final decisions and approvals.

Never silently make an important business, architectural, security,
or production decision.

## MCP Tools
Use the Atlassian MCP tools for:
- Jira
- Confluence

Use GitHub MCP tools for:
- Repository information
- Branches
- Pull Requests
- Issues
- GitHub-related operations

Use the terminal for:
- Build
- Unit tests
- Integration tests
- Static analysis
- Dependency checks
- Git commands

Use the appropriate tool instead of asking the user to manually
copy information that is already available through an MCP tool.

## Requirements Rules
When analyzing requirements:
1. Read the Jira User Story.
2. Search related Confluence documentation.
3. Identify functional requirements.
4. Identify non-functional requirements.
5. Identify acceptance criteria.
6. Identify business rules.
7. Identify validation rules.
8. Identify error scenarios.
9. Identify security requirements.
10. Identify missing information.

Never invent missing requirements.

If information is missing, ask the user.
Use:
"Not Found"

when information cannot be established from the available sources.

## Documentation

The following files are lifecycle artifacts:

docs/requirements.md
docs/architecture.md
docs/design-review.md
docs/impl-plan.md
docs/code-review.md
docs/verification.md

Keep these documents consistent with each other.

Do not delete existing decisions or findings without explaining why.

## Human Approval Gates

Approval is required before:
- Finalizing requirements
- Approving architecture
- Starting production implementation
- Creating a Pull Request
- Modifying Jira
- Modifying Confluence

When approval is required, stop and ask the user.

## Coding Rules

Before changing code:

1. Inspect the existing repository.
2. Understand existing architecture.
3. Identify reusable components.
4. Follow existing coding conventions.
5. Make the smallest appropriate change.

Do not perform unrelated refactoring.

Do not introduce unnecessary dependencies.

## Security

Never:
- commit passwords
- commit API tokens
- commit OAuth credentials
- expose secrets
- hardcode credentials

Validate external/user input.

Handle authorization and authentication appropriately.

## Testing
Every implementation should include appropriate:

- happy-path tests
- negative tests
- validation tests
- missing-data tests
- error-handling tests
- integration tests where applicable

Never claim that a test passed unless it was actually executed.

## Git
Use meaningful commits.

Before committing:
- inspect git diff
- check for secrets
- run relevant tests

Before creating a PR:
- inspect complete diff
- verify requirements
- verify tests
- verify documentation
- verify code review
- verify verification evidence

## PR

Never create a PR without explicit human approval.

The PR description must contain:

## Summary

2-3 sentences.

## Changes Made

Bulleted list of important files and changes.

## Test Evidence

Actual commands and results or CI evidence.

## Known Limitations

Include Not Found items and out-of-scope items.

## Reviewer Checklist

- [ ] Requirements satisfied
- [ ] Architecture approved
- [ ] Design review completed
- [ ] Implementation reviewed
- [ ] Tests passed
- [ ] Security reviewed
- [ ] Documentation completed
- [ ] Verification completed