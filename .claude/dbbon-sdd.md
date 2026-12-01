# dbbon-sdd — Bloom

```
vault_folder:         Bloom
title_prefixes:       backend, frontend, setup
issue_body:           spec
gh_project:           Bloom

test_dir:             bloom-backend
test_single:          ./mvnw test -Dtest={test}
test_all:             ./mvnw test

test_dir_frontend:    bloom-frontend
test_single_frontend: npm test
test_all_frontend:    npm test
```

**Monorepo.** Spring Boot backend in `bloom-backend/`, Angular frontend in
`bloom-frontend/`. The unsuffixed `test_*` keys are the backend defaults; use the
`_frontend` variants for frontend tickets. `test_dir` says which directory each pair runs
in — neither runs from the repo root.

**Frontend runs the whole suite even for a single test.** `@angular/build:unit-test` has
no stable single-file flag, and the suite is small enough that it doesn't matter.

**`issue_body: spec`** — the full spec becomes the GitHub Issue body. This is the default
and could be omitted; it's stated explicitly because Dscribe sits on the other setting,
and an unstated default reads like an oversight when two projects disagree.