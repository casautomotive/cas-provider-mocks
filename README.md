# cas-provider-mocks

Local mock servers for CAS VIN provider APIs. Each provider runs as a separate Express server and returns seeded fake data based on the VIN.

## Providers

| Provider  | Default Port | Env Var         |
|-----------|-------------|-----------------|
| NHTSA     | 3001        | `NHTSA_PORT`    |
| VinLink   | 3002        | `VINLINK_PORT`  |
| BlackBook | 3003        | `BLACKBOOK_PORT`|
| DAT       | 3004        | `DAT_PORT`      |
| Fusable   | 3005        | `FUSABLE_PORT`  |

## Usage

```bash
pnpm start
```

Set `FAILURE_RATE` (0–1) to simulate API failures (default: `0.2`):

```bash
FAILURE_RATE=0 pnpm start
```
