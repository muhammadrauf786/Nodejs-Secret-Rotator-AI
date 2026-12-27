# Node.js Secret Rotator AI: AWS Rotation Sketch

Node.js sketch for rotating an AWS Secrets Manager database credential, mutating a PostgreSQL password, checking application health, and rolling back when authentication fails.

Full write-up: https://muhammadrauf.com/aws-secrets-manager-rotation-nodejs-zero-downtime/

## Honest scope, read first

Checked on 2026-12-27 by static trace and Node syntax checks. The entry point, RDS connector, and rollback module contain escaped template literals and cannot load as committed. Only the rotator module and test file parse. The test uses Jest globals, but the package test script runs it directly with Node instead of Jest. There is no lockfile. Dependencies, AWS, a database, the model, and tests were not run.

Do not use this sketch to rotate production credentials yet. It is not a Secrets Manager rotation Lambda: there is no step event, no createSecret, setSecret, testSecret, or finishSecret handler, and no AWSPENDING, AWSCURRENT, or AWSPREVIOUS staging label handling. The only Secrets Manager call generates a random password. The new secret is never stored, the secret identifier is unused, and mock mode uses a fixed published password without a mock label. The database step changes the single live app_user password in place, so the promised double password zero downtime strategy is not implemented; PostgreSQL alternating users are named in comments only. The ALTER USER statement interpolates username and password into SQL text. The health check is a coin flip returning a fixed log line, ignoring the password. Rollback prints reverting and restored messages but restores no secret version, no database password, and no application state, and fatal errors still exit with success.

## What exists

- Random password generation call
- Fixed mock password fallback
- PostgreSQL password mutation sketch
- Coin flip health check simulation
- Substring or model log analysis for rollback decision
- Jest style rollback test

## Installation

```bash
git clone https://github.com/muhammadrauf786/Nodejs-Secret-Rotator-AI.git
cd Nodejs-Secret-Rotator-AI
npm install
npm start
```

Node.js 18 or newer is the intended baseline. The documented start command will fail until source syntax is repaired, and the rotation contract still needs implementation.

## Safer workflow

1. Repair syntax, test runner, lockfile, and mock labelling. Fail closed on mock credentials.
2. Implement the four step rotation Lambda contract with staging labels and idempotency.
3. Use alternating users with a shared group role for pooled production applications.
4. Store the pending version before touching the database, test with a real connection, then finish.
5. Quote identifiers and literals correctly, validate role names, use a privileged rotator credential.
6. Make rollback restore label and database state, signal applications, verify recovery, and exit non-zero on failure.
7. Keep model advice advisory, validate JSON, redact logs, and alarm on stuck pending versions.

## Testing

Needed coverage: clean startup, Jest runner, each rotation step idempotency, pending version storage, alternating user flip, real test connection, SQL quoting, rollback restoration, exit codes, and mock labelling.

## Limitations

- Entry point, RDS connector, and rollback module cannot load, wrong test runner, no lockfile
- No rotation Lambda steps or staging labels, new secret never stored
- Fixed mock password fallback, unlabelled
- Single live user changed in place, no alternating users or zero downtime
- SQL interpolation for ALTER USER, no verification query
- Health check is a coin flip, rollback only prints messages
- Fatal errors exit with success

## Contributing

See CONTRIBUTING.md. Synthetic credentials only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
