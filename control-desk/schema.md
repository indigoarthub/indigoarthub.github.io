# Control Desk Record Schema

## Metadata Standards

All records in the Control Desk use YAML front matter followed by structured Markdown documentation.

### Milestone Schema (`milestones/milestone-XX.md`)
```yaml
---
id: M-2026-001
title: Frontend-API Integration & Small Business Fashion Expansion
status: approved
owner: Human / Loom & Logic
risk_level: medium
created: 2026-12-01
---
```

### Approval Schema (`approvals/approval-XX.md`)
```yaml
---
id: A-2026-001
milestone: M-2026-001
approver: Human Owner
status: granted
date: 2026-12-01
---
```

### Verification Schema (`evidence/verification-XX.md`)
```yaml
---
id: V-2026-001
milestone: M-2026-001
result: passed
date: 2026-12-01
---
```
