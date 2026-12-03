# Tool installation evidence (SEEN)

Captured 2026-12-03 from the sandbox install runs. Logs are transient; this summary is committed.

## REA (npm ci + build)
```text
added 548 packages in 17s
 Tasks:    3 successful, 3 total
  Time:    41.991s 
EXIT=0
```

## Attachment app (npm install --legacy-peer-deps + lint + build)
```text
/tmp/kilo2/vault-install.log:npm error       @tailwindcss/vite@"^4.3.3" from the root project
/tmp/kilo2/vault-install.log:npm error     1 more (@vitejs/plugin-react)
/tmp/kilo2/vault-install.log:npm error
/tmp/kilo2/vault-install.log:npm error Fix the upstream dependency conflict, or retry this command with --force or --legacy-peer-deps to accept an incorrect (and potentially broken) dependency resolution.
/tmp/kilo2/vault-install.log:npm error
/tmp/kilo2/vault-install.log:npm error
/tmp/kilo2/vault-install.log:npm error For a full report see:
/tmp/kilo2/vault-install.log:npm error /home/af7e243d70b1613d780683967f922c564c184de46ee2602f376510d67458f427/.npm/_logs/2026-12-03T10_48_12_016Z-eresolve-report.txt
/tmp/kilo2/vault-install.log:npm error A complete log of this run can be found in: /home/af7e243d70b1613d780683967f922c564c184de46ee2602f376510d67458f427/.npm/_logs/2026-12-03T10_48_12_016Z-debug-0.log
/tmp/kilo2/vault-install.log:EXIT=1
/tmp/kilo2/vault-install-2.log:added 393 packages in 28s
/tmp/kilo2/vault-install-2.log:EXIT=0
```

## SpikeStrip (npm install + CLI help)
```text
added 3 packages in 517ms
SpikeStrip — reversible source comments
EXIT=0
```

## wraith (npm install)
```text
added 69 packages in 578ms
EXIT=0
```

## REA doctor (summary; full JSON at tools/evidence/rea-doctor.json)
healthy: false | node: 24.22.1 | CLI commands: 153 | MCP tools: 207 | external engines configured: hopper, ghidra, ida-registration, jadx, kuna-installation
